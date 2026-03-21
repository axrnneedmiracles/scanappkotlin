import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fileLoc = path.join(dir, file);
    if (fs.statSync(fileLoc).isDirectory()) {
      results = results.concat(walk(fileLoc));
    } else if (fileLoc.endsWith('.jsx') || fileLoc.endsWith('.css') || fileLoc.endsWith('.js')) {
      results.push(fileLoc);
    }
  });
  return results;
}

const files = walk('src');
files.push('tailwind.config.js');

let count = 0;
files.forEach(f => {
  if (!fs.existsSync(f)) return;
  let content = fs.readFileSync(f, 'utf8');
  let orig = content;
  
  // Replace #060D1F -> #0D0D0D
  content = content.replace(/#060D1F/ig, '#0D0D0D');
  
  // Replace #FF6B35 -> #C8FF00
  content = content.replace(/#FF6B35/ig, '#C8FF00');
  
  // Replace rgba(255,107,53, -> rgba(200,255,0,
  content = content.replace(/rgba\(255,\s*107,\s*53,/ig, 'rgba(200,255,0,');
  
  if (content !== orig) {
    fs.writeFileSync(f, content, 'utf8');
    count++;
    console.log('Modified', f);
  }
});

console.log(`Replaced colors in ${count} files.`);
