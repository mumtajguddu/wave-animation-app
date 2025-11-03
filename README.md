# 🌊 Wave Animation Studio

A beautiful, interactive wave animation studio built with React.js featuring multiple wave types, real-time controls, and stunning visual effects.

![Wave Animation Demo](https://img.shields.io/badge/Demo-Live-green)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Live Demo

[**View Live Application**](https://mumtajguddu.github.io/wave-animation-app)

## ✨ Features

### 🎮 Multiple Wave Types
- **Sine Waves** - Classic smooth oscillations
- **Cosine Waves** - Phase-shifted sine waves
- **Triangle Waves** - Linear rise and fall patterns
- **Square Waves** - Digital on/off patterns
- **Sawtooth Waves** - Linear rise with sudden drops
- **Noise Waves** - Complex multi-frequency patterns

### 🎨 Real-time Controls
- **Wave Count** - Control number of simultaneous waves (1-8)
- **Amplitude** - Adjust wave height (10-200px)
- **Frequency** - Control wave density (0.001-0.1)
- **Speed** - Animation speed (0.1-5x)
- **Opacity** - Wave transparency (0.1-1)
- **Line Width** - Stroke thickness (1-10px)

### ⚡ Visual Effects
- **Trail Effect** - Beautiful motion trails
- **Color Customization** - Individual wave colors
- **Color Presets** - Predefined beautiful gradients
- **Smooth Animations** - 60fps canvas rendering

### 📱 Responsive Design
- Works on desktop, tablet, and mobile devices
- Adaptive layout for different screen sizes
- Touch-friendly controls on mobile

## 🛠️ Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn
- Git

### Local Development

1. **Clone the repository**
   \\\ash
   git clone https://github.com/mumtajguddu/wave-animation-app.git
   cd wave-animation-app
   \\\

2. **Install dependencies**
   \\\ash
   npm install
   \\\

3. **Start development server**
   \\\ash
   npm start
   \\\

4. **Open in browser**
   - Navigate to \http://localhost:3000\
   - The app will automatically reload when you make changes

### Using PowerShell Scripts (Windows)

1. **Run setup script**
   \\\powershell
   .\\scripts\\setup.ps1
   \\\

2. **Run deployment script**
   \\\powershell
   .\\scripts\\deploy.ps1
   \\\

## 🚀 Deployment

### Deploy to GitHub Pages

1. **Update package.json**
   - Replace \yourusername\ in the \homepage\ field with your GitHub username

2. **Install gh-pages**
   \\\ash
   npm install --save-dev gh-pages
   \\\

3. **Deploy the app**
   \\\ash
   npm run deploy
   \\\

4. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Select **GitHub Actions** as the source

### Manual Deployment Steps

\\\ash
# Build the project
npm run build

# Deploy to gh-pages
npx gh-pages -d build

# Or use the included script
npm run deploy
\\\

## 📁 Project Structure

\\\
wave-animation-app/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── WaveCanvas.js      # Main canvas component
│   │   ├── ControlPanel.js    # Control interface
│   │   ├── ErrorBoundary.js   # Error handling
│   │   └── index.js           # Component exports
│   ├── styles/
│   │   └── App.css            # Main stylesheet
│   ├── App.js                 # Main application component
│   └── index.js               # Application entry point
├── scripts/
│   ├── setup.ps1              # Setup script for Windows
│   └── deploy.ps1             # Deployment script
├── docs/                      # Documentation
├── package.json
└── README.md
\\\

## 🎯 Usage Guide

### Basic Controls
1. **Play/Pause** - Start or stop the animation
2. **Wave Type** - Select from 6 different wave algorithms
3. **Wave Count** - Add multiple overlapping waves
4. **Amplitude** - Make waves taller or shorter
5. **Frequency** - Control how close together waves are
6. **Speed** - Adjust animation speed

### Color Customization
- Click color pickers to change individual wave colors
- Use preset color combinations for quick styling
- Colors are applied in sequence to each wave

### Effects
- Enable **Trail Effect** for beautiful motion trails
- Adjust **Opacity** for transparent wave effects
- Modify **Line Width** for thicker or thinner waves

## 🔧 Available Scripts

- \
pm start\ - Runs development server
- \
pm run build\ - Builds for production
- \
pm test\ - Runs test suite
- \
pm run deploy\ - Deploys to GitHub Pages
- \
pm run lint\ - Runs ESLint
- \
pm run format\ - Formats code with Prettier

## 🎨 Customization

### Adding New Wave Types
Edit \waveFunctions\ in \WaveCanvas.js\:

\\\javascript
const waveFunctions = {
  customWave: (x, time, frequency, amplitude) => {
    // Your custom wave algorithm
    return Math.sin(x * frequency + time) * amplitude;
  }
};
\\\

### Adding Color Presets
Update \colorPresets\ in \ControlPanel.js\:

\\\javascript
const colorPresets = [
  ['#color1', '#color2', '#color3'],
  // Add more presets...
];
\\\

## 🐛 Troubleshooting

### Common Issues

1. **Build fails**
   - Clear node_modules: \
m -rf node_modules && npm install\
   - Update dependencies: \
pm update\

2. **Deployment fails**
   - Check \homepage\ field in package.json
   - Ensure GitHub repository exists
   - Verify gh-pages is installed

3. **Canvas not rendering**
   - Check browser console for errors
   - Ensure JavaScript is enabled
   - Try refreshing the page

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \git checkout -b feature/amazing-feature\
3. Commit changes: \git commit -m 'Add amazing feature'\
4. Push to branch: \git push origin feature/amazing-feature\
5. Open a Pull Request

## 📝 Changelog

### v1.0.0
- Initial release
- 6 wave types
- Real-time controls
- Color customization
- GitHub Pages deployment

## 🙏 Acknowledgments

- **React Team** - For the amazing framework
- **Canvas API** - For powerful graphics capabilities
- **GitHub** - For free hosting with GitHub Pages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Mumtaj_Guudu**
- GitHub: [@yourusername](https://github.com/mumtajguddu)
- Project: [Wave Animation Studio](https://github.com/mumtajguddu/wave-animation-app)

## 🌟 Show your support

Give a ⭐️ if this project helped you!

---

**Note**: Remember to replace \yourusername\ with your actual GitHub username in all configuration files and documentation.
# wave-animation-app
