import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generatePDF() {
    try {
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();
        const htmlPath = path.join(__dirname, '../public/assets/resume/resume.html');
        
        // Read the HTML file
        const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
        
        // Set the HTML content
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
        
        // Generate PDF
        const pdfPath = path.join(__dirname, '../public/assets/resume/D_Sabarishwaran_Resume.pdf');
        await page.pdf({
            path: pdfPath,
            format: 'A4',
            margin: {
                top: '10mm',
                right: '10mm',
                bottom: '10mm',
                left: '10mm'
            },
            printBackground: true
        });
        
        console.log(`✓ PDF created successfully at: ${pdfPath}`);
        await browser.close();
    } catch (error) {
        console.error('Error generating PDF:', error.message);
        process.exit(1);
    }
}

generatePDF();
