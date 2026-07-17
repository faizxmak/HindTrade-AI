-- Update Script to inject full Engineering and Packaging Telemetry into the 10 Anchor Products

-- Furniture Products
UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "Solid Mango Wood",
    "secondaryMaterials": ["Powder Coated Cast Iron"],
    "weight": { "value": 45000, "unit": "g" },
    "dimensions": { "l": 180, "w": 90, "h": 76, "unit": "cm" },
    "tolerance": "±5mm",
    "packagingType": "Flat-packed corrugated box",
    "unitsPerCarton": 1,
    "cartonWeight": 48,
    "manufacturingProcess": ["Kiln Drying", "CNC Routing", "Hand Sanding", "PU Coating"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'c0000001-0001-4000-8000-000000000001';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "Sheesham (Rosewood)",
    "secondaryMaterials": ["Brass Handles"],
    "weight": { "value": 35000, "unit": "g" },
    "dimensions": { "l": 90, "w": 40, "h": 110, "unit": "cm" },
    "tolerance": "±3mm",
    "packagingType": "Assembled with edge protectors",
    "unitsPerCarton": 1,
    "cartonWeight": 38,
    "manufacturingProcess": ["Hand Carving", "Joinery", "Wax Polishing"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'c0000001-0002-4000-8000-000000000002';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "Walnut Wood",
    "secondaryMaterials": ["Epoxy Resin", "Iron"],
    "weight": { "value": 28000, "unit": "g" },
    "dimensions": { "l": 120, "w": 60, "h": 45, "unit": "cm" },
    "tolerance": "±2mm",
    "packagingType": "Crate packaging for resin protection",
    "unitsPerCarton": 1,
    "cartonWeight": 32,
    "manufacturingProcess": ["Resin Pouring", "Curing", "Polishing", "Leg Assembly"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'c0000001-0003-4000-8000-000000000003';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "Natural Rattan Cane",
    "secondaryMaterials": ["Teak Wood Frame"],
    "weight": { "value": 8500, "unit": "g" },
    "dimensions": { "l": 75, "w": 80, "h": 90, "unit": "cm" },
    "tolerance": "±5mm",
    "packagingType": "Bubble wrapped + Kraft paper",
    "unitsPerCarton": 2,
    "cartonWeight": 19,
    "manufacturingProcess": ["Steam Bending", "Hand Weaving", "Varnishing"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'c0000001-0004-4000-8000-000000000004';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "Acacia Wood",
    "secondaryMaterials": ["Steel Hardware"],
    "weight": { "value": 55000, "unit": "g" },
    "dimensions": { "l": 200, "w": 180, "h": 35, "unit": "cm" },
    "tolerance": "±5mm",
    "packagingType": "Multi-box Flat-pack",
    "unitsPerCarton": 1,
    "cartonWeight": 58,
    "manufacturingProcess": ["Machine Planing", "Drilling", "Matte Finishing"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'c0000001-0005-4000-8000-000000000005';

-- Textile Products
UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "100% Cotton",
    "secondaryMaterials": ["Ring-Spun Yarn"],
    "weight": { "value": 600, "unit": "g" },
    "dimensions": { "l": 140, "w": 70, "h": 1, "unit": "cm" },
    "tolerance": "±2%",
    "packagingType": "Poly-wrapped bundles",
    "unitsPerCarton": 24,
    "cartonWeight": 15,
    "manufacturingProcess": ["Spinning", "Weaving", "Dyeing", "Double Stitching"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'd0000001-0001-4000-8000-000000000001';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "Recycled PET Yarn",
    "secondaryMaterials": ["Cotton Blend"],
    "weight": { "value": 1200, "unit": "g" },
    "dimensions": { "l": 150, "w": 130, "h": 1.5, "unit": "cm" },
    "tolerance": "±3%",
    "packagingType": "Rolled with paper band",
    "unitsPerCarton": 12,
    "cartonWeight": 16,
    "manufacturingProcess": ["Yarn Blending", "Jacquard Weaving", "Fringing"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'd0000001-0002-4000-8000-000000000002';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "Organic Cotton Percale",
    "secondaryMaterials": [],
    "weight": { "value": 1800, "unit": "g" },
    "dimensions": { "l": 270, "w": 230, "h": 1, "unit": "cm" },
    "tolerance": "±2%",
    "packagingType": "Self-fabric pouch inside carton",
    "unitsPerCarton": 10,
    "cartonWeight": 19,
    "manufacturingProcess": ["GOTS Weaving", "Bleaching", "Stitching"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'd0000001-0003-4000-8000-000000000003';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "New Zealand Wool",
    "secondaryMaterials": ["Cotton Canvas Backing"],
    "weight": { "value": 14500, "unit": "g" },
    "dimensions": { "l": 240, "w": 150, "h": 2, "unit": "cm" },
    "tolerance": "±5%",
    "packagingType": "Rolled tightly in heavy gauge PE plastic",
    "unitsPerCarton": 1,
    "cartonWeight": 15,
    "manufacturingProcess": ["Hand Tufting", "Latex Application", "Shearing"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'd0000001-0004-4000-8000-000000000004';

UPDATE products SET material_specs = '{
  "engineering": {
    "primaryMaterial": "100% Polyester",
    "secondaryMaterials": ["Acrylic Blackout Coating"],
    "weight": { "value": 2100, "unit": "g" },
    "dimensions": { "l": 213, "w": 132, "h": 0.5, "unit": "cm" },
    "tolerance": "±1%",
    "packagingType": "Folded with stiffener board",
    "unitsPerCarton": 15,
    "cartonWeight": 33,
    "manufacturingProcess": ["Weaving", "Acrylic Coating", "Eyelet Punching"]
  },
  "compliance": { "factoryVerified": true }
}'::jsonb WHERE id = 'd0000001-0005-4000-8000-000000000005';
