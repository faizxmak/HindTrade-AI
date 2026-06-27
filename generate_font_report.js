const fs = require('fs');
const path = require('path');

function readJsonFile(filePath) {
    try {
        const buffer = fs.readFileSync(filePath);
        let str = buffer.toString('utf8');
        if (str.charCodeAt(0) === 0xFEFF) {
            str = str.slice(1);
        }
        // Try parsing as utf8
        try {
            return JSON.parse(str);
        } catch (e) {
            // Fallback to utf16le
            let str16 = buffer.toString('utf16le');
            if (str16.charCodeAt(0) === 0xFEFF) {
                str16 = str16.slice(1);
            }
            return JSON.parse(str16);
        }
    } catch (err) {
        console.error('Error reading', filePath, err);
        return [];
    }
}

const landingData = readJsonFile('landing_fonts.json');
const dashboardData = readJsonFile('dashboard_fonts.json');

function extractFonts(line) {
    const fonts = [];
    const matches = line.match(/font-(sans|serif|mono|heading|urbanist|cormorant|inter|playfair)/g);
    if (matches) {
        matches.forEach(m => {
            if (!fonts.includes(m)) fonts.push(m);
        });
    }
    return fonts;
}

function guessUseCase(line) {
    line = line.toLowerCase();
    if (line.includes('<h1') || line.includes('<h2') || line.includes('<h3') || line.includes('text-2xl') || line.includes('text-3xl') || line.includes('text-4xl') || line.includes('text-5xl') || line.includes('text-6xl')) {
        return 'Heading / Display Title';
    }
    if (line.includes('text-[8px]') || line.includes('text-[9px]') || line.includes('text-[10px]') || line.includes('text-xs') || line.includes('tracking-widest') || line.includes('tracking-[0.2em]') || line.includes('tracking-[0.25em]')) {
        return 'Microcopy / Tag / Label (often uppercase, wide tracking)';
    }
    if (line.includes('<button') || line.includes('hover:bg') || line.includes('transition-all')) {
        return 'Interactive / Button / Link';
    }
    if (line.includes('<p ') || line.includes('text-base') || line.includes('text-lg') || line.includes('text-sm')) {
        return 'Body Text / Paragraph';
    }
    if (line.includes('<span') || line.includes('<div')) {
        return 'Inline / Block Container (General Data Display)';
    }
    return 'Misc UI Element';
}

function processData(data, sectionName) {
    let output = `## ${sectionName}\n\n`;
    
    // Group by file
    const byFile = {};
    if (Array.isArray(data)) {
        data.forEach(item => {
            const relPath = path.relative(process.cwd(), item.Path).replace(/\\/g, '/');
            if (!byFile[relPath]) byFile[relPath] = [];
            byFile[relPath].push(item);
        });
    }

    for (const [file, items] of Object.entries(byFile)) {
        output += `### File: \`${file}\`\n`;
        output += `| LOC | Font Used | Identified Use Case (UC) | Snippet |\n`;
        output += `|---|---|---|---|\n`;
        items.forEach(item => {
            const fonts = extractFonts(item.Line).join(', ');
            const uc = guessUseCase(item.Line);
            const snippet = item.Line.trim().substring(0, 100).replace(/\|/g, '\\|') + '...';
            output += `| L${item.LineNumber} | **${fonts}** | ${uc} | \`${snippet}\` |\n`;
        });
        output += `\n`;
    }
    return output;
}

let markdown = `# CSS UI Font Usage Comparison: Landing Page vs Showroom (Dashboard)\n\n`;
markdown += `This document provides a comprehensive mapping of every file, Line of Code (LOC), and the Use Case (UC) for fonts matching the Landing Page vs the Showroom.\n\n`;

markdown += `## Global Font Configurations (\`globals.css\` & \`layout.tsx\`)\n`;
markdown += `- **font-sans**: Mapped to \`Inter\`. Used for body, microcopy, UI elements, data labels.\n`;
markdown += `- **font-serif**: Mapped to \`Cormorant Garamond\`. Used for headings, elegant display values, formal text.\n`;
markdown += `- **font-mono**: Mapped to \`Space Mono\`. Used for tech-focused data (HSN codes, latencies), badges, system outputs.\n`;
markdown += `- **font-heading**: Mapped to \`Playfair Display\`. Alternative serif for specific grand headings.\n\n`;
markdown += `---\n\n`;

markdown += processData(landingData, 'Landing Page Font Usage');
markdown += `---\n\n`;
markdown += processData(dashboardData, 'Showroom / Dashboard Font Usage');

const artifactPath = 'C:\\Users\\Harshit singh\\.gemini\\antigravity-ide\\brain\\b415867e-16fb-4904-8d99-0ea61edca90a\\font_comparison_analysis.md';
fs.writeFileSync(artifactPath, markdown, 'utf8');
console.log('Artifact generated at', artifactPath);
