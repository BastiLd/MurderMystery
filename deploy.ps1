<#
    Aktenzeichen Ungelöst — Deployment nach GitHub Pages
    Aufruf:  .\deploy.ps1 -RepoUrl "https://github.com/DEINNAME/aktenzeichen.git"
#>
param(
    [Parameter(Mandatory = $true)][string]$RepoUrl,
    [string]$Message = "Aktenzeichen Ungelöst — Update",
    [string]$Branch  = "main"
)

$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot

Write-Host ""
Write-Host "  AKTENZEICHEN — Deployment" -ForegroundColor Red
Write-Host "  ------------------------------------" -ForegroundColor DarkGray

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "  Git ist nicht installiert. Download: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path ".git")) {
    Write-Host "  Repository wird angelegt ..." -ForegroundColor Gray
    git init | Out-Null
    git branch -M $Branch
}

$remotes = git remote
if ($remotes -notcontains "origin") {
    git remote add origin $RepoUrl
} else {
    git remote set-url origin $RepoUrl
}

Write-Host "  Dateien werden übertragen ..." -ForegroundColor Gray
git add .

$staged = git diff --cached --name-only
if ([string]::IsNullOrWhiteSpace($staged)) {
    Write-Host "  Keine Änderungen — nichts zu tun." -ForegroundColor Yellow
} else {
    git commit -m $Message | Out-Null
}

git push -u origin $Branch

$slug = $RepoUrl -replace '.*github\.com[:/]', '' -replace '\.git$', ''
$user = $slug.Split('/')[0]
$repo = $slug.Split('/')[1]

Write-Host ""
Write-Host "  Fertig." -ForegroundColor Green
Write-Host "  Jetzt noch einmalig auf GitHub:" -ForegroundColor Gray
Write-Host "    Settings -> Pages -> Source: 'Deploy from a branch' -> $Branch / (root)" -ForegroundColor White
Write-Host ""
Write-Host "  Danach erreichbar unter:" -ForegroundColor Gray
Write-Host "    https://$user.github.io/$repo/" -ForegroundColor Cyan
Write-Host ""
