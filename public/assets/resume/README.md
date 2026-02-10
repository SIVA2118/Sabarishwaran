# Resume PDF Generation Guide

## Option 1: Automatic PDF Generation (Recommended)

### Prerequisites
- Node.js installed

### Steps

1. **Install Puppeteer** (a one-time setup):
   ```bash
   npm install puppeteer
   ```

2. **Generate PDF**:
   ```bash
   node scripts/generateResumePDF.js
   ```

   This will create `D_Sabarishwaran_Resume.pdf` in the `/public/assets/resume/` folder.

---

## Option 2: Manual PDF Generation

### Using Google Chrome/Chromium:

1. Open the resume in your browser:
   - Run your development server: `npm run dev`
   - Navigate to: `http://localhost:5173/assets/resume/resume.html` (or your dev server URL)

2. Print to PDF:
   - Press `Ctrl+P` (Windows) or `Cmd+P` (Mac)
   - Select "Save as PDF"
   - Save as `D_Sabarishwaran_Resume.pdf` in the `/public/assets/resume/` folder

---

## Option 3: Online Conversion Tools

1. Host the resume HTML file or use an online HTML-to-PDF tool:
   - [pdfreactor.com](https://www.pdfreactor.com/)
   - [convertio.co](https://convertio.co/)
   - [zamzar.com](https://www.zamzar.com/)

2. Upload the `resume.html` file and convert to PDF
3. Save the PDF as `D_Sabarishwaran_Resume.pdf` in `/public/assets/resume/`

---

## Verifying Your Setup

Once the PDF is created, test the download button on your portfolio:
- The "📥 Download Resume" button should trigger the download of `D_Sabarishwaran_Resume.pdf`

---

## Files Included

- **resume.html** - Styled, printer-friendly HTML resume
- **generateResumePDF.js** - Node.js script for automatic PDF generation
- This README with instructions
