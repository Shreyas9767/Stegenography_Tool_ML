# 🛡️ Stego Secure - Advanced Steganography & ML Detection Platform

A modern, cyber-themed web application built with Next.js, React, and TypeScript that provides secure steganography capabilities with AES encryption and machine learning-based threat detection.

## 🌟 Features

### 🔐 Security Features
- **AES-256 Encryption**: Military-grade encryption for maximum security
- **LSB Steganography**: Advanced hiding techniques for invisible data embedding
- **ML Detection**: AI-powered threat detection and analysis
- **Multi-format Support**: JPG, PNG, BMP, and other popular image formats
- **Character Limit**: Support for up to 5000 characters of hidden text

### 🎨 UI/UX Features
- **Cyber-themed Design**: Dark theme with neon green and blue accents
- **Glassmorphism Effects**: Modern blur and transparency effects
- **Framer Motion Animations**: Smooth transitions and hover effects
- **Responsive Design**: Optimized for desktop and mobile devices
- **Theme Toggle**: Day/night mode switching capability

### 🔑 Authentication
- **NextAuth.js Integration**: Secure authentication system
- **OAuth Providers**: Google and GitHub sign-in options
- **Protected Routes**: Secure access to application features
- **User Management**: Profile management and session handling

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Python 3.8+ (for backend)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/steganography.git
   cd steganography
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   
   Create a `.env.local` file in the `frontend` directory:
   ```env
   # NextAuth.js Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here

   # Google OAuth
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret

   # GitHub OAuth
   GITHUB_CLIENT_ID=your-github-client-id
   GITHUB_CLIENT_SECRET=your-github-client-secret
   ```

5. **Start the development servers**
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   python app.py
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
steganography/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App router pages
│   │   ├── (auth)/          # Authentication pages
│   │   ├── (protected)/     # Protected pages
│   │   ├── api/             # API routes
│   │   └── globals.css      # Global styles
│   ├── components/          # React components
│   │   ├── ui/              # UI components
│   │   ├── navbar.tsx       # Navigation component
│   │   └── ...
│   ├── lib/                 # Utility functions
│   └── hooks/               # Custom React hooks
├── backend/                 # Python Flask backend
│   ├── app.py              # Main Flask application
│   ├── routes.py           # API routes
│   ├── config.py           # Configuration
│   └── requirements.txt    # Python dependencies
└── extension/              # Browser extension
    ├── manifest.json       # Extension manifest
    ├── background.js       # Background script
    └── ...
```

## 🎯 Pages Overview

### 🏠 Landing Page (`/`)
- Cyber-themed hero section with animated shield icon
- Feature showcase with hover effects
- Google and GitHub sign-in buttons
- Smooth entrance animations

### 🏡 Home Page (`/home`)
- Welcome message and platform overview
- Feature grid with detailed descriptions
- Security notice and guidelines
- Call-to-action buttons

### 🎯 Aim Page (`/aim`)
- Mission and vision statements
- Core values and principles
- Achievement highlights
- Team goals and objectives

### 👥 About Page (`/about`)
- Team member profiles
- Skills and expertise showcase
- Social media links
- Contact information

### 📞 Contact Page (`/contact`)
- Interactive contact form
- Contact information cards
- Social media integration
- Quick response indicators

### 🛠️ Stego Tool (`/app`)
- Main steganography application
- Encode/Decode functionality
- Image upload and processing
- ML detection results

## 🔧 Configuration

### OAuth Setup

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add `http://localhost:3000/api/auth/callback/google` to authorized redirect URIs

#### GitHub OAuth
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL to `http://localhost:3000/api/auth/callback/github`

### Backend Configuration
The backend runs on port 5000 by default. Make sure to update the frontend API calls if you change this port.

## 🎨 Customization

### Theme Colors
The application uses CSS custom properties for theming. You can modify colors in `globals.css`:

```css
:root {
  --cyber-green: 0 255 136;    /* Neon green */
  --cyber-blue: 0 207 255;     /* Cyber blue */
  --cyber-dark: 10 10 15;     /* Dark background */
}
```

### Animations
Framer Motion animations can be customized in individual components. The CSS includes utility classes for common animations:

- `.cyber-pulse` - Pulsing animation
- `.cyber-float` - Floating animation
- `.cyber-glow-hover` - Glow effect on hover

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Railway/Heroku)
1. Create a new project on Railway or Heroku
2. Connect your GitHub repository
3. Set environment variables
4. Deploy the backend service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Anurag Arote** - Lead Developer & Project Manager
- **Shreyas Mohire** - ML Engineer & Security Specialist


## 📞 Support

- **Email**: contact@stegosecure.com
- **GitHub**: [stego-secure](https://github.com/stego-secure)

## 🔒 Security Notice

This is a demonstration tool designed for educational and research purposes. While we implement industry-standard security measures, please do not use this platform with highly sensitive data in production environments.

---

**Designed and developed by Anurag and Shreyas**
