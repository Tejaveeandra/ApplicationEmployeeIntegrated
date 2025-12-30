# Import Path Fixes Guide

## Summary
There are 271 import errors in the codebase. Most are due to incorrect import paths using `from "widgets/..."` and `from "assets/..."` instead of relative paths.

## Fixed Files
The following critical files have been fixed:
- All `useAuth` imports in hooks
- Key component files in EmployeeComponents
- Container files
- Critical OnBoardingStatus components

## Remaining Issues

### Pattern 1: Widgets Imports
**Problem:** `from "widgets/Button/Button"`  
**Solution:** Replace with relative path based on file location
- Files in `src/components/EmployeeComponents/` → `from "../../../widgets/Button/Button"`
- Files in `src/components/EmployeeComponents/OnBoardingStatus/` → `from "../../../../widgets/Button/Button"`
- Files in nested folders need more `../`

### Pattern 2: Assets Imports  
**Problem:** `from "assets/EmployeeOnBoarding/..."`  
**Solution:** Replace with `from "../../../assets/EmployeeAssets/EmployeeOnBoarding/..."`
- Employee-related assets should use `EmployeeAssets` folder
- Calculate relative path based on file depth

### Pattern 3: useAuth Imports
**Problem:** `from "useAuth"`  
**Solution:** 
- Files in `src/hooks/EmployeeHooks/` → `from "../../useAuth"`
- Files in `src/components/...` → `from "../../../hooks/useAuth"` or `from "../useAuth"` if in EmployeeComponents

## Quick Fix Script

Run this PowerShell script to fix remaining imports:

```powershell
# Fix widgets imports
Get-ChildItem -Path "src" -Include *.js,*.jsx -Recurse | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $relativePath = "../" * (($_.FullName -split "\\").Count - 2)
    $newContent = $content -replace 'from\s+["'']widgets/([^"'']+)["'']', "from `"$relativePath`widgets/`$1`""
    if ($content -ne $newContent) {
        Set-Content -Path $_.FullName -Value $newContent -NoNewline
        Write-Host "Fixed: $($_.Name)"
    }
}

# Fix assets imports (EmployeeAssets)
Get-ChildItem -Path "src" -Include *.js,*.jsx -Recurse | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $relativePath = "../" * (($_.FullName -split "\\").Count - 2)
    $newContent = $content -replace 'from\s+["'']assets/(Employee[^"'']+)["'']', "from `"$relativePath`assets/EmployeeAssets/`$1`""
    $newContent = $newContent -replace 'from\s+["'']assets/(SkillTest[^"'']+)["'']', "from `"$relativePath`assets/EmployeeAssets/`$1`""
    $newContent = $newContent -replace 'from\s+["'']assets/(onboarding[^"'']+)["'']', "from `"$relativePath`assets/EmployeeAssets/`$1`""
    if ($content -ne $newContent) {
        Set-Content -Path $_.FullName -Value $newContent -NoNewline
        Write-Host "Fixed: $($_.Name)"
    }
}
```

## Manual Fix Checklist

For files that need manual attention:
1. Calculate depth: Count folders from `src/` to your file
2. Widgets: Use `../../` (depth-1 times) + `widgets/...`
3. Assets: Use `../../` (depth-1 times) + `assets/EmployeeAssets/...` for employee assets
4. useAuth: Use `../../` to reach `hooks/useAuth` or `../useAuth` if in EmployeeComponents

## Files Still Needing Fixes

Check these directories:
- `src/components/EmployeeComponents/OnBoardingStatus/EmployeeNavOverview/` (26 files)
- `src/components/EmployeeComponents/OnBoardingStatus/CoDoUpdatePopup/` (multiple files)
- `src/components/EmployeeComponents/ManagerMapping/` (multiple files)
- `src/widgets/EmployeeWidgets/` (multiple files)
- `src/containers/EmployeeContainer/` (some files)

