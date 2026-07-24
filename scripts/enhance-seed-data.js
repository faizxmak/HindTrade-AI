const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'seed-50-sports-skus.sql');
const outputFile = path.join(__dirname, 'seed-50-sports-skus-enhanced.sql');

const sqlContent = fs.readFileSync(inputFile, 'utf-8');

function processProduct(name, family, tradeTerms, materialSpecs) {
  const n = name.toLowerCase();
  const f = family.toLowerCase();
  
  const ts = JSON.parse(JSON.stringify(tradeTerms));
  const ms = JSON.parse(JSON.stringify(materialSpecs));
  
  if (n.includes('ball') || f.includes('ball')) {
    ms.engineering.weight = { unit: 'g', value: 430 };
    ms.engineering.dimensions = { l: 22, w: 22, h: 22, unit: 'cm' };
    ms.engineering.primaryMaterial = 'Thermal Bonded PU / Rubber';
    ms.engineering.secondaryMaterials = ['Butyl Bladder', 'Latex Valve'];
    ms.engineering.manufacturingProcess = 'Vulcanized / Thermo Bonded';
    ms.compliance.certificates = [
      { name: 'ISO 9001:2015', status: 'ACTIVE' },
      { name: 'FIFA / Official Standard', status: 'VERIFIED' }
    ];
    ms.manufacturing.capabilities = ["OEM", "ODM", "Custom Branding", "Deflation Packaging"];
    ts.commercial.moq = 500;
  } 
  else if (n.includes('bat') || n.includes('racket') || n.includes('stick') || f.includes('racket')) {
    ms.engineering.weight = { unit: 'kg', value: 1.2 };
    ms.engineering.dimensions = { l: 85, w: 11, h: 6, unit: 'cm' };
    ms.engineering.primaryMaterial = n.includes('bat') ? 'Grade-1 English Willow' : 'Carbon Fiber Composite';
    ms.engineering.secondaryMaterials = ['Premium Grip Tape', 'Resin Binder'];
    ms.compliance.certificates = [
      { name: 'FSC Certified Wood', status: 'ACTIVE' },
      { name: 'ISO 9001:2015', status: 'VERIFIED' }
    ];
    ms.manufacturing.capabilities = ["OEM", "ODM", "Custom Grips", "Laser Engraving"];
    ts.commercial.moq = 200;
  }
  else if (f.includes('activewear') || n.includes('legging') || n.includes('shorts') || n.includes('tracksuit') || n.includes('sock') || n.includes('balaclava') || n.includes('stringer') || n.includes('beanie')) {
    ms.engineering.weight = { unit: 'g', value: n.includes('tracksuit') ? 800 : 180 };
    ms.engineering.dimensions = { l: 30, w: 20, h: 5, unit: 'cm' };
    ms.engineering.primaryMaterial = n.includes('wool') ? 'Merino Wool' : 'Polyester Spandex Blend';
    ms.engineering.secondaryMaterials = ['Elastane Thread', 'Silicone Grippers'];
    ms.compliance.certificates = [
      { name: 'Oeko-Tex Standard 100', status: 'ACTIVE' },
      { name: 'WRAP Certified', status: 'VERIFIED' },
      { name: 'BSCI', status: 'ACTIVE' }
    ];
    ms.manufacturing.capabilities = ["OEM", "ODM", "Cut & Sew", "Sublimation Printing"];
    ts.commercial.moq = 1000;
  }
  else if (f.includes('protective') || n.includes('glove') || n.includes('guard') || n.includes('pad')) {
    ms.engineering.weight = { unit: 'g', value: 450 };
    ms.engineering.dimensions = { l: 35, w: 18, h: 10, unit: 'cm' };
    ms.engineering.primaryMaterial = n.includes('leather') ? 'Premium Cowhide Leather' : 'High-Density EVA Foam';
    ms.engineering.secondaryMaterials = ['Velcro Straps', 'Gel Padding'];
    ms.compliance.certificates = [
      { name: 'CE EN 13277', status: 'ACTIVE' },
      { name: 'ISO 9001:2015', status: 'VERIFIED' }
    ];
    ms.manufacturing.capabilities = ["OEM", "ODM", "Injection Molding", "Custom Stitching"];
    ts.commercial.moq = 300;
  }
  else {
    ms.engineering.weight = { unit: 'kg', value: 3.5 };
    ms.engineering.dimensions = { l: 50, w: 30, h: 25, unit: 'cm' };
    ms.engineering.primaryMaterial = 'Heavy Duty Nylon / PVC / Steel';
    ms.engineering.secondaryMaterials = ['Stainless Steel Hardware', 'Nylon Stitching'];
    ms.compliance.certificates = [
      { name: 'ISO 9001:2015', status: 'ACTIVE' },
      { name: 'SGS Verified', status: 'VERIFIED' }
    ];
    ms.manufacturing.capabilities = ["OEM", "ODM", "Custom Dimensions", "Bulk Palletizing"];
  }

  const basePrice = n.includes('bat') || n.includes('racket') || n.includes('bag') ? 45 : 15;
  ts.commercial.priceIndication.range = [basePrice, basePrice * 1.2];

  return { ts, ms };
}

let header = sqlContent.substring(0, sqlContent.indexOf('VALUES') + 6);
let body = sqlContent.substring(sqlContent.indexOf('VALUES') + 6);

const rows = body.split(/\),\s*\(/);
console.log(`Found ${rows.length} rows to process.`);

const newRows = rows.map((row, i) => {
  let cleanRow = row.replace(/^\s*\(/, '').replace(/\)\s*;?\s*$/, '');
  
  const stringMatch = cleanRow.match(/'([^']*)'/g);
  if (!stringMatch) return row;
  
  // Find name and family by looking at the array. Name is usually at index 4 (0-indexed). 
  // Let's just use string parsing to find name and family more robustly.
  // Actually, we can use JSON.parse(tradeTerms) to get family from the JSON regex.
  
  const jsonRegex = /'(\{.*?\})'(?:::jsonb)?/g;
  const jsons = [...cleanRow.matchAll(jsonRegex)];
  
  if (jsons.length === 2) {
    try {
      const rawTs = JSON.parse(jsons[0][1]);
      const rawMs = JSON.parse(jsons[1][1]);
      
      const { ts, ms } = processProduct(cleanRow, cleanRow, rawTs, rawMs);
      
      cleanRow = cleanRow.replace(jsons[0][0], `'${JSON.stringify(ts)}'::jsonb`);
      cleanRow = cleanRow.replace(jsons[1][0], `'${JSON.stringify(ms)}'::jsonb`);
    } catch(e) {
      console.log('Error parsing row json');
    }
  }
  
  return (i === 0 ? '\n(' : '') + cleanRow + (i === rows.length - 1 ? ');' : '');
});

fs.writeFileSync(outputFile, header + newRows.join('),\n('), 'utf-8');
console.log('Successfully generated ' + outputFile);
