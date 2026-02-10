# PowerShell Script to Generate PDF Resume
$resumePath = "d:\Sabarishwaran\public\assets\resume\resume.html"

Write-Host "========================================"
Write-Host "Resume PDF Generator"
Write-Host "========================================"

if (Test-Path $resumePath) {
    Write-Host "Resume HTML file found!"
    Write-Host "Opening resume in default browser..."
    
    $fileUri = "file:///" + $resumePath.Replace("\", "/")
    Start-Process $fileUri
    
    Write-Host ""
    Write-Host "NEXT STEPS:"
    Write-Host "1. When the resume opens in your browser"
    Write-Host "2. Press Ctrl+P"
    Write-Host "3. Select 'Save as PDF'"
    Write-Host "4. Save to: public/assets/resume/"
    Write-Host "5. Filename: D_Sabarishwaran_Resume.pdf"
    Write-Host ""
    Write-Host "Once saved, the Download Resume button will work!"
} else {
    Write-Host "Resume file not found at: $resumePath"
}
