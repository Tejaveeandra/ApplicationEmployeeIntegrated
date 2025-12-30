# PowerShell script to fix all import paths in the codebase
$ErrorActionPreference = "Continue"

Write-Host "Starting import path fixes..." -ForegroundColor Cyan

# Get all JS/JSX files
$files = Get-ChildItem -Path "src" -Include *.js,*.jsx -Recurse | Where-Object { $_.FullName -notmatch "node_modules" }

$fixedCount = 0

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $originalContent = $content
    $modified = $false
    
    # Calculate depth (how many ../ needed to reach src)
    $relativePath = $file.FullName.Replace((Get-Location).Path + "\", "")
    $depth = ($relativePath -split "\\").Count - 1
    $relativePrefix = "../" * $depth
    
    # Fix useAuth imports
    if ($content -match 'from\s+["'']useAuth["'']') {
        $hookPath = if ($file.DirectoryName -like "*hooks*") { 
            "../useAuth" 
        } else { 
            $relativePrefix + "hooks/useAuth" 
        }
        $content = $content -replace 'from\s+["'']useAuth["'']', "from `"$hookPath`""
        $modified = $true
    }
    
    # Fix widgets/ imports
    if ($content -match 'from\s+["'']widgets/') {
        $content = $content -replace 'from\s+["'']widgets/([^"'']+)["'']', "from `"$relativePrefix`widgets/`$1`""
        $modified = $true
    }
    
    # Fix assets/ imports - map to EmployeeAssets for employee-related assets
    if ($content -match 'from\s+["'']assets/') {
        $content = $content -replace 'from\s+["'']assets/(Employee[^"'']+)["'']', "from `"$relativePrefix`assets/EmployeeAssets/`$1`""
        $content = $content -replace 'from\s+["'']assets/(SkillTest[^"'']+)["'']', "from `"$relativePrefix`assets/EmployeeAssets/`$1`""
        $content = $content -replace 'from\s+["'']assets/(onboarding[^"'']+)["'']', "from `"$relativePrefix`assets/EmployeeAssets/`$1`""
        $content = $content -replace 'from\s+["'']assets/(sidebaricons[^"'']+)["'']', "from `"$relativePrefix`assets/EmployeeAssets/`$1`""
        $content = $content -replace 'from\s+["'']assets/(icons[^"'']+)["'']', "from `"$relativePrefix`assets/EmployeeAssets/`$1`""
        $content = $content -replace 'from\s+["'']assets/(EmployeeProfileCrad[^"'']+)["'']', "from `"$relativePrefix`assets/EmployeeAssets/`$1`""
        $content = $content -replace 'from\s+["'']assets/(RightSideInformation[^"'']+)["'']', "from `"$relativePrefix`assets/EmployeeAssets/`$1`""
        # Fix remaining assets (non-employee)
        $content = $content -replace 'from\s+["'']assets/([^"'']+)["'']', "from `"$relativePrefix`assets/`$1`""
        $modified = $true
    }
    
    if ($modified -and $content -ne $originalContent) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        $fixedCount++
        Write-Host "Fixed: $($file.FullName)" -ForegroundColor Green
    }
}

Write-Host "`nFixed $fixedCount files." -ForegroundColor Cyan

