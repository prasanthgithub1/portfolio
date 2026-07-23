$ErrorActionPreference = "Stop"

Write-Host "Checking Node.js version..." -ForegroundColor Cyan
node -v
npm -v

Write-Host "Checking available disk space..." -ForegroundColor Cyan
Get-PSDrive -PSProvider FileSystem | Select-Object Name,
    @{Name='UsedGB';Expression={[math]::Round($_.Used/1GB,2)}},
    @{Name='FreeGB';Expression={[math]::Round($_.Free/1GB,2)}} | Format-Table -AutoSize

Write-Host "Removing incomplete installation files..." -ForegroundColor Cyan
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue

Write-Host "Verifying npm cache..." -ForegroundColor Cyan
npm cache verify

Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install

Write-Host "Running TypeScript validation..." -ForegroundColor Cyan
npm run typecheck

Write-Host "Installation completed. Starting the development server..." -ForegroundColor Green
npm run dev
