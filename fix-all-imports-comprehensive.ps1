# Comprehensive script to fix all import paths
$ErrorActionPreference = "Continue"

Write-Host "Starting comprehensive import path fixes..." -ForegroundColor Cyan

# Get all JS/JSX files
$files = Get-ChildItem -Path "src" -Include *.js,*.jsx -Recurse | Where-Object { 
    $_.FullName -notmatch "node_modules" -and 
    $_.FullName -notmatch "\\node_modules\\" 
}

$fixedCount = 0
$totalFiles = $files.Count
$currentFile = 0

foreach ($file in $files) {
    $currentFile++
    $content = Get-Content $file.FullName -Raw -ErrorAction SilentlyContinue
    if (-not $content) { continue }
    
    $originalContent = $content
    $modified = $false
    
    # Calculate relative path depth (how many ../ needed to reach src)
    $relativePath = $file.FullName.Replace((Resolve-Path "src").Path + "\", "").Replace((Get-Location).Path + "\src\", "")
    $depth = ($relativePath -split "\\").Count - 1
    $relativePrefix = if ($depth -gt 0) { "../" * $depth } else { "../" }
    
    # Fix widgets/ imports - replace with relative path
    if ($content -match 'from\s+["'']widgets/') {
        $content = $content -replace 'from\s+["'']widgets/([^"'']+)["'']', "from `"$relativePrefix`widgets/`$1`""
        $modified = $true
    }
    
    # Fix assets/ imports - map employee-related assets to EmployeeAssets
    if ($content -match 'from\s+["'']assets/') {
        # Employee-related asset patterns
        $employeeAssetPatterns = @(
            'EmployeeOnBoarding',
            'EmployeeProfileCrad',
            'SkillTest',
            'onboarding_status_table',
            'sidebaricons',
            'icons',
            'RightSideInformation',
            'Family',
            'Qualification',
            'ManagerMappingAndUnmappingAssets',
            'managermappingsearch'
        )
        
        foreach ($pattern in $employeeAssetPatterns) {
            if ($content -match "assets/$pattern") {
                $content = $content -replace "from\s+['`"]assets/$pattern([^'`"]+)['`"]", "from `"$relativePrefix`assets/EmployeeAssets/$pattern`$1`""
                $modified = $true
            }
        }
        
        # Fix remaining assets (non-employee) - just add relative path
        $content = $content -replace 'from\s+["'']assets/([^"'']+)["'']', "from `"$relativePrefix`assets/`$1`""
        if ($content -ne $originalContent) { $modified = $true }
    }
    
    if ($modified -and $content -ne $originalContent) {
        try {
            Set-Content -Path $file.FullName -Value $content -NoNewline -Encoding UTF8
            $fixedCount++
            if ($fixedCount % 10 -eq 0) {
                Write-Host "Progress: $currentFile/$totalFiles files processed, $fixedCount fixed" -ForegroundColor Yellow
            }
        } catch {
            Write-Host "Error fixing $($file.Name): $_" -ForegroundColor Red
        }
    }
}

Write-Host "`nFixed $fixedCount files out of $totalFiles total." -ForegroundColor Green

