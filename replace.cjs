const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const replacements = [
  { regex: /VẬT LÝ THẦY TIẾN/g, replacement: 'VẬT LÝ CÔ HOA' },
  { regex: /Vật Lý Thầy Tiến/gi, replacement: 'Vật Lý Cô Hoa' },
  { regex: /Thầy Lê Trung Tiến/gi, replacement: 'Cô Hoa' },
  { regex: /Lê Trung Tiến/gi, replacement: 'Cô Hoa' },
  { regex: /Thầy Tiến/gi, replacement: 'Cô Hoa' },
  { regex: /Trung Tâm Bồi Dưỡng HSG Trung Tiến/gi, replacement: 'Trung Tâm Bồi Dưỡng HSG Cô Hoa' },
  { regex: /Trung Tiến/gi, replacement: 'Cô Hoa' }
];

walkDir('./src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = content;
    for (let r of replacements) {
      modified = modified.replace(r.regex, function(match) {
         // try to match casing somewhat, or just use replacement directly for now
         // Actually, let's just do exact replacements for standard cases to preserve case, 
         // but 'gi' is fine if we provide the exact string
         return r.replacement;
      });
    }
    
    // Custom fixups for case insensitive matches that got clobbered to Title Case
    // if needed. But let's just apply the regex
    if (content !== modified) {
      fs.writeFileSync(filePath, modified, 'utf8');
      console.log('Modified:', filePath);
    }
  }
});
