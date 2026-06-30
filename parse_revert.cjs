const fs = require('fs');

const files = [
  'Admin.css', 'App.tsx', 'ContentEditor.tsx', 
  'Dashboard.tsx', 'Hero.css', 'Navbar.tsx', 'Submissions.tsx'
];

if (!fs.existsSync('revert')) {
  fs.mkdirSync('revert');
}

files.forEach(file => {
  const content = fs.readFileSync(`extracted_${file}.txt`, 'utf8');
  try {
    const json = JSON.parse(content);
    let output = json.output;
    // Extract everything between the header and footer
    const startIndex = output.indexOf('The following code has been modified to include a line number before every line');
    if (startIndex === -1) {
       fs.writeFileSync(`revert/${file}`, output);
       return;
    }
    
    let actualContent = output.substring(output.indexOf('\n', startIndex) + 1);
    const endIndex = actualContent.indexOf('The above content shows the entire, complete file contents');
    if (endIndex !== -1) {
      actualContent = actualContent.substring(0, endIndex).trim();
    }
    
    // Remove line numbers "1: "
    const cleanContent = actualContent.split('\n').map(line => {
      const match = line.match(/^\d+:\s?(.*)/);
      return match ? match[1] : line;
    }).join('\n');
    
    fs.writeFileSync(`revert/${file}`, cleanContent);
    console.log(`Reverted ${file}`);
  } catch (e) {
    console.error(`Error parsing ${file}`, e);
  }
});
