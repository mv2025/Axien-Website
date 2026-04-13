const fs = require('fs');
const path = require('path');

const curDir = process.cwd();
const files = fs.readdirSync(curDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(curDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    const updated = content.replace(/>Education<\/a>/g, '>Medical Education</a>');
    if (content !== updated) {
        fs.writeFileSync(filePath, updated);
        console.log(`Updated ${file}`);
    }
});
console.log('Global rename complete.');
