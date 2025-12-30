const fs = require('fs');
const path = require('path');

// Function to get relative path from source file to target
function getRelativePath(fromFile, toTarget) {
  const fromDir = path.dirname(fromFile);
  const toPath = path.resolve(fromDir, toTarget);
  const srcPath = path.resolve(__dirname, 'src');
  
  // Calculate relative path
  let relative = path.relative(fromDir, path.resolve(srcPath, toTarget));
  
  // Normalize path separators
  relative = relative.replace(/\\/g, '/');
  
  // Ensure it starts with ./
  if (!relative.startsWith('.')) {
    relative = './' + relative;
  }
  
  return relative;
}

// Function to fix imports in a file
function fixImportsInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  
  // Fix useAuth imports
  if (content.includes('from "useAuth"') || content.includes("from 'useAuth'")) {
    const relativePath = getRelativePath(filePath, 'hooks/useAuth.js');
    content = content.replace(/from\s+["']useAuth["']/g, `from "${relativePath}"`);
    modified = true;
  }
  
  // Fix widgets/ imports - need to calculate proper relative path
  const widgetsMatches = content.match(/from\s+["']widgets\/([^"']+)["']/g);
  if (widgetsMatches) {
    widgetsMatches.forEach(match => {
      const widgetPath = match.match(/widgets\/([^"']+)/)[1];
      const relativePath = getRelativePath(filePath, `widgets/${widgetPath}`);
      content = content.replace(match, `from "${relativePath}"`);
      modified = true;
    });
  }
  
  // Fix assets/ imports - map to EmployeeAssets
  const assetsMatches = content.match(/from\s+["']assets\/([^"']+)["']/g);
  if (assetsMatches) {
    assetsMatches.forEach(match => {
      const assetPath = match.match(/assets\/([^"']+)/)[1];
      // Check if it's an Employee asset
      if (assetPath.includes('Employee') || 
          assetPath.includes('SkillTest') || 
          assetPath.includes('onboarding') ||
          assetPath.includes('sidebaricons') ||
          assetPath.includes('icons') ||
          assetPath.includes('EmployeeProfileCrad') ||
          assetPath.includes('RightSideInformation')) {
        const relativePath = getRelativePath(filePath, `assets/EmployeeAssets/${assetPath}`);
        content = content.replace(match, `from "${relativePath}"`);
        modified = true;
      } else {
        // Regular asset
        const relativePath = getRelativePath(filePath, `assets/${assetPath}`);
        content = content.replace(match, `from "${relativePath}"`);
        modified = true;
      }
    });
  }
  
  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  return false;
}

// Recursively find all JS/JSX files
function findFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      // Skip node_modules
      if (file !== 'node_modules' && file !== '.git') {
        findFiles(filePath, fileList);
      }
    } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Main execution
console.log('Starting import path fixes...');
const srcDir = path.join(__dirname, 'src');
const files = findFiles(srcDir);

let fixedCount = 0;
files.forEach(file => {
  if (fixImportsInFile(file)) {
    fixedCount++;
    console.log(`Fixed: ${path.relative(__dirname, file)}`);
  }
});

console.log(`\nFixed ${fixedCount} files.`);

