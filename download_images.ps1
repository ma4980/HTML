# AURA Specialty Coffee - Local Images Downloader
# This script downloads all the high-quality Unsplash images used in the project locally.

$urls = @{
    "hero.jpg"        = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop"
    "product.jpg"     = "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop"
    "story.jpg"       = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop"
    "environment.jpg" = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop"
    "blog.jpg"        = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop"
}

$assetsDir = Join-Path $PSScriptRoot "assets"
if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
    Write-Host "Created assets directory at $assetsDir" -ForegroundColor Green
}

Write-Host "Starting image downloads..." -ForegroundColor Cyan

foreach ($item in $urls.GetEnumerator()) {
    $dest = Join-Path $assetsDir $item.Key
    Write-Host "Downloading $($item.Key) from Unsplash..."
    try {
        Invoke-WebRequest -Uri $item.Value -OutFile $dest -TimeoutSec 30
        Write-Host "Success: Saved to assets/$($item.Key)" -ForegroundColor Green
    } catch {
        Write-Warning "Failed to download $($item.Key): $_"
    }
}

Write-Host "Download process completed!" -ForegroundColor Cyan
