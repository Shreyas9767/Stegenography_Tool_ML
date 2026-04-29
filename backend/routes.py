
from flask import Blueprint, jsonify, request, send_file
import os
import io
import base64
from PIL import Image
import numpy as np

from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
import random

main_bp = Blueprint('main', __name__)

_ml_model = None


def get_ml_model():
    """
    Lazily load the steganalysis model once and reuse it.
    Assumes the model file was saved with a compatible Keras version.
    """
    global _ml_model
    if _ml_model is None:
        # Import keras lazily so that environments without TensorFlow/keras
        # can still run the app (they will fall back to the heuristic).
        import keras  # type: ignore

        model_path = os.path.join(
            os.path.dirname(os.path.abspath(__file__)),
            "steganalysis_resnet50_model.keras",
        )
        _ml_model = keras.models.load_model(model_path, compile=False)
    return _ml_model


def generate_key(password: str) -> bytes:
    password_bytes = password.encode()
    salt = b'stegano_secure_salt_2024'
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=100000,
    )
    key = base64.urlsafe_b64encode(kdf.derive(password_bytes))
    return key

def encrypt_message(message: str, password: str) -> str:
    key = generate_key(password)
    f = Fernet(key)
    encrypted = f.encrypt(message.encode())
    return base64.b64encode(encrypted).decode()

def decrypt_message(encrypted_message: str, password: str) -> str:
    try:
        key = generate_key(password)
        f = Fernet(key)
        encrypted_bytes = base64.b64decode(encrypted_message.encode())
        decrypted = f.decrypt(encrypted_bytes)
        return decrypted.decode()
    except:
        return "Decryption failed - incorrect password or corrupted data"

def embed_message_lsb(image_array, message):
    data_index = 0
    message_bits = ''.join(format(ord(char), '08b') for char in message)
    message_bits += '1111111111111110'
    
    height, width, channels = image_array.shape
    
    for i in range(height):
        for j in range(width):
            for k in range(channels):
                if data_index < len(message_bits):
                    pixel_value = image_array[i, j, k]
                    pixel_value = (pixel_value & 0xFE) | int(message_bits[data_index])
                    image_array[i, j, k] = pixel_value
                    data_index += 1
                else:
                    return image_array
    
    return image_array

def extract_message_lsb(image_array):
    binary_data = ""
    height, width, channels = image_array.shape
    
    for i in range(height):
        for j in range(width):
            for k in range(channels):
                binary_data += str(image_array[i, j, k] & 1)
    
    message_bits = []
    for i in range(0, len(binary_data), 8):
        byte = binary_data[i:i+8]
        if len(byte) == 8:
            if byte == '11111110':
                break
            message_bits.append(byte)
    
    message = ''.join(chr(int(byte, 2)) for byte in message_bits)
    return message

def detect_steganography(image_array):
    height, width, channels = image_array.shape
    total_pixels = height * width * channels
    
    lsb_changes = 0
    for i in range(height):
        for j in range(width):
            for k in range(channels):
                if (image_array[i, j, k] & 1) == 1:
                    lsb_changes += 1
    
    change_ratio = lsb_changes / total_pixels
    
    suspicious = change_ratio > 0.45
    confidence = min(change_ratio * 2, 1.0) if suspicious else max(1 - change_ratio * 2, 0.0)
    
    return {
        'suspicious': suspicious,
        'confidence': confidence
    }


def detect_steganography_ml(image_array):
    """
    Use the trained Keras model to detect whether an image likely contains
    hidden data. Falls back to a binary suspicious/confidence output.
    """
    print("USING ML MODEL")
    
    model = get_ml_model()

    # Assumption: model expects RGB images shaped like typical ResNet inputs.
    # If your model was trained with a different input size or preprocessing,
    # adjust target_size and normalization accordingly.
    target_size = (224, 224)

    image = Image.fromarray(image_array.astype("uint8")).convert("RGB")
    image = image.resize(target_size)

    x = np.array(image).astype("float32") / 255.0
    x = np.expand_dims(x, axis=0)

    preds = model.predict(x)

    # Handle common output shapes: (1,), (1,1), or (1,n_classes)
    prob = None
    if preds.ndim == 1:
        prob = float(preds[0])
    elif preds.ndim == 2 and preds.shape[1] == 1:
        prob = float(preds[0, 0])
    elif preds.ndim == 2 and preds.shape[1] >= 2:
        # Assume binary classification with softmax: [no_stego, stego]
        prob = float(preds[0, -1])
    else:
        # Fallback: best-effort scalar
        prob = float(preds.flatten()[0])

    prob = max(0.0, min(1.0, prob))

    return {
        "suspicious": prob >= 0.5,
        "confidence": prob,
    }

@main_bp.route('/', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'success',
        'message': 'Flask application is running'
    })

@main_bp.route('/api/status', methods=['GET'])
def api_status():
    return jsonify({
        'api': 'active',
        'version': '1.0.0'
    })

@main_bp.route('/api/encode', methods=['POST'])
def encode_message():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        image_file = request.files['image']
        message = request.form.get('message', '')
        password = request.form.get('password', 'default-key')
        
        if not message:
            return jsonify({'error': 'No message provided'}), 400
        
        image = Image.open(image_file.stream).convert('RGB')
        image_array = np.array(image)
        
        encrypted_message = encrypt_message(message, password)
        
        stego_array = embed_message_lsb(image_array.copy(), encrypted_message)
        stego_image = Image.fromarray(stego_array.astype('uint8'))
        
        img_io = io.BytesIO()
        stego_image.save(img_io, 'PNG')
        img_io.seek(0)
        
        return send_file(img_io, mimetype='image/png')
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@main_bp.route('/api/decode', methods=['POST'])
def decode_message():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        image_file = request.files['image']
        password = request.form.get('password', 'default-key')
        
        image = Image.open(image_file.stream).convert('RGB')
        image_array = np.array(image)

        # Prefer ML-based detection; if the model cannot be loaded or
        # inference fails for any reason, fall back to the heuristic.
        try:
            detection_result = detect_steganography_ml(image_array)
        except Exception:
            detection_result = detect_steganography(image_array)
        
        encrypted_message = extract_message_lsb(image_array)
        decrypted_message = decrypt_message(encrypted_message, password)
        
        return jsonify({
            'message': decrypted_message,
            'detection': detection_result
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
