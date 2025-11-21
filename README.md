# QR Code Scanner and Generator

A simple web-based application for scanning and generating QR codes using HTML, CSS, and JavaScript.

## Features

- **QR Code Scanning**: Scan QR codes using your device's camera
- **QR Code Generation**: Generate QR codes from text or URLs
- **Camera Selection**: Choose from available cameras
- **Responsive Design**: Works on desktop and mobile devices
- **User-Friendly Interface**: Clean and intuitive UI with alerts

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- [qrcode.js](https://github.com/davidshimjs/qrcodejs) - For QR code generation
- [html5-qrcode](https://github.com/mebjas/html5-qrcode) - For QR code scanning
- [SweetAlert2](https://sweetalert2.github.io/) - For user notifications
- [Font Awesome](https://fontawesome.com/) - For icons

## How to Use

1. Clone or download the repository
2. Open `index.html` in a modern web browser (Chrome, Firefox, Safari, etc.)
3. **Scanning QR Codes**:
   - Click the "Start" button to begin scanning
   - Select your preferred camera from the dropdown
   - Point your camera at a QR code
   - The decoded content will be displayed in a popup
4. **Generating QR Codes**:
   - Enter text or a URL in the input field
   - Click the "Generate" button
   - The QR code will appear below the input
   - Use "Clear QR" to remove the generated code

## Browser Requirements

- Modern browser with camera access support
- HTTPS is required for camera access (or localhost)

## File Structure

- `index.html` - Main HTML file
- `style.css` - Stylesheet
- `main.js` - JavaScript functionality
- `.hintrc` - HTMLHint configuration

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).