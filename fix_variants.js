const fs = require('fs');
const path = require('path');
const dir = 'src/components/showroom/dossier';

fs.readdirSync(dir).forEach(file => {
  if (file.endsWith('.tsx')) {
    const p = path.join(dir, file);
    let content = fs.readFileSync(p, 'utf8');
    
    // Replace all instances of `ease: "something"` or `ease: [0.16, 1, 0.3, 1]` with `ease: ... as any`
    // but avoid double `as any` if it already exists
    content = content.replace(/ease:\s*(\[[^\]]+\]|"[^"]+")(?!\s*as\s*any)/g, 'ease: $1 as any');
    
    fs.writeFileSync(p, content);
  }
});
console.log('Framer motion easing TS errors fixed.');
