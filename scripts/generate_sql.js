const fs = require('fs');
const crypto = require('crypto');

const productsText = `1 | Premium Grade-1 English Willow Cricket Bat (9-12 Straight Grains) | UK | 100 Pcs
2 | FIFA-Quality Pro Thermal Bonded PU Soccer Ball (Size 5, Textured) | Germany | 500 Pcs
3 | Club-Grade 4-Piece Alum-Tanned Leather Cricket Ball (80+ Stitches) | Australia | 1000 Pcs
4 | Professional 24-Panel Hand-Stitched Match Rugby Ball (Grade-A Rubber) | France | 500 Pcs
5 | Carbon Fiber Composite Field Hockey Stick (Twin-Tube Core, 90% Carbon) | Netherlands | 200 Pcs
6 | Professional Bovine Leather Hook-and-Loop Boxing Gloves (16 oz) | USA | 250 Pairs
7 | Adjustable High-Density Polyethylene (HDPE) Agility Training Hurdles | USA | 1000 Units
8 | Premium Poly-Dacron Heavy Battle Ropes (1.5 in x 50 ft, Nylon Sleeved) | Australia | 200 Units
9 | Olympic Chrome-Plated Solid Steel Dumbbell Bar (Threaded Collar) | UK | 500 Pcs
10 | Pro-Style PU Coated Shin Guards with EVA Foam Backing | Spain | 1000 Pairs
11 | Hand-Stitched Synthetic Leather Goalkeeper Gloves with Finger-Spine Protection | UK | 500 Pairs
12 | Professional Leather Focus Mitts with Gel Lining (Punching Pads) | USA | 300 Pairs
13 | Premium Grade-1 Alum Tanned Leather Wicket Keeping Gloves (Gel-Reinforced) | Australia | 150 Pairs
14 | Heavy Duty PVC Agility Speed Ladder (8-Rung, 4-Meter, Adjustable) | Germany | 2000 Pcs
15 | Futsal Low-Bounce PU Ball (Butyl Bladder, Size 4, Filled Core) | Brazil | 1000 Pcs
16 | Professional Dual-Density Polyurethane Athletic Supporter & Guard | Australia | 5000 Pcs
17 | Heavy-Duty Nylon Webbing Rugby Tackle Bag (High-Density Foam Core) | UK | 150 Pcs
18 | Pro-Level Canvas Punching Bag (100 lbs, Reinforced Triple-Stitch, Unfilled) | USA | 500 Pcs
19 | Elite-Level Composite Shaft Lacrosse Stick (Mesh Pocket, Titanium-Alloy) | USA | 500 Units
20 | Hand-Sewn Premium Calfskin Leather Football (Vintage Display/Match Ball) | Japan | 300 Pcs
21 | Seamless Compression Leggings (85% Nylon, 15% Spandex, 280 GSM) | USA | 1000 Pairs
22 | Performance Athletic Gym Shorts (Four-Way Stretch Polyester, Laser-Cut) | USA | 1500 Pcs
23 | Heavyweight Fleece Hooded Tracksuit (360 GSM, 80/20 Cotton-Poly Blend) | UK | 500 Sets
24 | Anti-Odor Merino Wool Blend Thermal Base Layer (Mulesing-Free, 200 GSM) | Canada | 800 Units
25 | Quick-Dry UPF 50+ Performance Running T-Shirt (Interlock Knit Polyester) | UAE | 2000 Pcs
26 | Premium Cotton Golf Polo Shirt (Double-Mercerized, 220 GSM) | UK | 1000 Pcs
27 | Anatomical Cycling Bib Shorts (Italian Gel Chamois Pad, High-Tension Lycra) | Italy | 500 Pairs
28 | Water-Resistant Thermal Softshell Windbreaker Jacket (Fleece Lined) | Germany | 500 Pcs
29 | High-Compression Sports Bra (Racerback, Molded Cups, Moisture-Wicking) | USA | 1000 Pcs
30 | Unisex French Terry Jogger Pants (320 GSM, Bio-Washed Organic Cotton) | UK | 1000 Pcs
31 | Quarter-Zip Technical Golf Pullover (Polyester-Spandex Grid Fleece) | USA | 1000 Pcs
32 | Windproof Ripstop Athletic Track Pants (Nylon Taffeta, Mesh Lined) | Australia | 1000 Pcs
33 | High-Performance Compression Socks (Graduated Tension, Nylon-Spandex) | Germany | 3000 Pairs
34 | Heavyweight Knitted Varsity Jacket (Wool Blend Body, Synthetic Leather Sleeve) | USA | 300 Pcs
35 | Moisture-Wicking Sleeveless Gym Stringer (100% Cotton-Lycra Blend, 180 GSM) | Australia | 3000 Pcs
36 | Elite-Level Badminton Grip Wraps (High-Absorption Polyurethane, Anti-Slip) | Malaysia | 10000 Pcs
37 | Polycarbonate Sports Protective Eyewear (Anti-Fog, Adjustable Strap) | USA | 1000 Units
38 | Molded EVA Protective Rugby Headgear (Scrum Cap, IRB Approved Spec) | Australia | 500 Pcs
39 | Neoprene Gym Lifting Belt with Steel Roller Buckle (Heavy Support) | USA | 1000 Pcs
40 | Heavy-Duty Cotton Hand Wraps for Combat Sports (Reinforced Thumb Loop) | UK | 5000 Pairs
41 | Ergonomic Gel-Padded Weightlifting Gloves (Amara Leather & Mesh) | USA | 1000 Pairs
42 | Thermoregulating Running Beanie (Nylon-Elastane Blend, Brushed Interior) | Canada | 2000 Pcs
43 | Wind-Resistant Technical Balaclava (Thermal Fleece-Lined, Spandex Fit) | USA | 1000 Pcs
44 | Professional Hockey Goal Keeper Protective Chest Guard (Molded HDPE) | Netherlands | 150 Pcs
45 | Laminated Polyurethane Match Volleyball (Butyl Bladder, Size 5) | Japan | 1000 Pcs
46 | Elite-Level Carbon Fiber Composite Squash Racket (Full-Graphite Frame) | France | 300 Pcs
47 | Premium Soft-Shell Cycling Warm-Up Booties (Waterproof Neoprene) | Belgium | 500 Pairs
48 | Technical Gym Holdall Duffel Bag (600D Tear-Resistant Polyester, Shoe Chamber) | Germany | 500 Pcs
49 | Quick-Dry Hooded Change Towel Robe (Microfiber/Cotton Terry Blend) | Australia | 500 Pcs
50 | Sublimated Polyester Team Jersey (Interlock Knit, Anti-Microbial Finish) | UK | 500 Pcs`;

const lines = productsText.split('\n').filter(Boolean);
const products = [];

lines.forEach((line, index) => {
    const parts = line.split('|').map(s => s.trim());
    if (parts.length >= 4) {
        const nameFull = parts[1];
        const target = parts[2];
        const moqFull = parts[3];
        
        let moq = 500;
        let moqUnit = 'Units';
        if (moqFull) {
            const moqMatch = moqFull.match(/(\d+)\s*(.*)/);
            if (moqMatch) {
                moq = parseInt(moqMatch[1], 10);
                moqUnit = moqMatch[2] || 'Units';
            }
        }

        let hsnCode = '9506.99.90';
        let productFamily = 'sports-equipment';
        let price = 25.00;
        
        const lowerName = nameFull.toLowerCase();
        if (lowerName.includes('cricket') && lowerName.includes('bat')) { hsnCode = '9506.99.20'; productFamily = 'cricket-equipment'; price = 150; }
        else if (lowerName.includes('soccer') || lowerName.includes('football') || lowerName.includes('futsal')) { hsnCode = '9506.62.10'; productFamily = 'ball-sports'; price = 18; }
        else if (lowerName.includes('rugby') || lowerName.includes('volleyball')) { hsnCode = '9506.62.90'; productFamily = 'ball-sports'; price = 22; }
        else if (lowerName.includes('glove') || lowerName.includes('mitt') || lowerName.includes('guard')) { hsnCode = '9506.99.90'; productFamily = 'protective-equipment'; price = 35; }
        else if (lowerName.includes('legging') || lowerName.includes('short') || lowerName.includes('pant') || lowerName.includes('shirt') || lowerName.includes('jacket') || lowerName.includes('pullover') || lowerName.includes('tracksuit') || lowerName.includes('bra') || lowerName.includes('jersey')) { hsnCode = '6114.30.00'; productFamily = 'activewear'; price = 28; }
        else if (lowerName.includes('racket') || lowerName.includes('stick')) { hsnCode = '9506.59.00'; productFamily = 'racket-sports'; price = 85; }

        let name = nameFull.substring(0, nameFull.indexOf('(')).trim();
        let subtitle = nameFull.includes('(') ? nameFull.substring(nameFull.indexOf('(') + 1, nameFull.indexOf(')')) : 'Premium Export Quality';
        if (!name) name = nameFull;
        
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const id = crypto.randomUUID();
        const sku = `HT-SPO-${1000 + index}`;
        
        products.push({ id, name, subtitle, target, moq, moqUnit, hsnCode, productFamily, slug, sku, price });
    }
});

let sql = `-- Seed script for 50 Sports & Activewear SKUs
INSERT INTO "public"."products" ("id", "created_at", "updated_at", "firm_id", "name", "subtitle", "hsn_code", "export_sku", "product_family", "revision", "last_verified", "images", "image_url", "hsn_confidence", "hsn_status", "trade_terms", "material_specs", "slug") VALUES \n`;

const values = products.map((p, i) => {
    const tradeTerms = JSON.stringify({
        aiLayer: {
            hsnAgent: { flagged: false, rulesApplied: ["GRI 1", "GRI 6"] },
            inventoryAgent: { status: "live", lastSync: new Date().toISOString() },
            complianceAgent: { score: 98, flagged: false }
        },
        logistics: { portCode: "INMUN", nearestPort: "Mundra Port", freightEstimateUsd: 1850, containerUtilization: "65%" },
        commercial: {
            moq: p.moq,
            moqUnit: p.moqUnit,
            escrowModel: "HindTrade Escrow Protection",
            paymentTerms: ["30% Deposit", "40% Quality Gate", "30% Final Release"],
            countryOfOrigin: "India",
            priceIndication: { unit: "Unit", range: [p.price * 0.9, p.price * 1.1], currency: "USD" }
        },
        trade_passport: {
            issueDate: new Date().toISOString(),
            passportId: "HT-PP-2026-" + (1000 + i),
            versionHistory: [{ date: "2026-07-20", changes: "Initial verification", version: "v1.0" }],
            exportReadyScore: 96
        },
        trade_intelligence: {
            chapter: p.hsnCode.substring(0, 2),
            hsnCode: p.hsnCode,
            hsnConfidence: 99,
            targetMarkets: [p.target, "EU", "UK", "US"],
            exportValueUsd: 1250000,
            griRulesApplied: ["GRI 1", "GRI 6"]
        }
    });

    const matSpecs = JSON.stringify({
        compliance: {
            certificates: [{ name: "ISO 9001:2015", status: "ACTIVE" }, { name: "SEDEX", status: "VERIFIED" }],
            lastAuditDate: "2026-01-10T00:00:00Z",
            factoryVerified: true
        },
        engineering: {
            weight: { unit: "g", value: 500 },
            dimensions: { h: 69, l: 69, w: 69, unit: "cm" },
            primaryMaterial: "Premium Export Grade Material",
            secondaryMaterials: ["High rebound FOAM 4.00 mm"],
            manufacturingProcess: "Precision Engineered"
        },
        manufacturing: {
            capabilities: ["OEM", "ODM", "Custom Branding"],
            leadTimeDays: { standard: 45 },
            annualCapacityUnits: 1200000,
            monthlyCapacityUnits: 100000
        },
        manufacturerCapability: {
            partnerName: "HindTrade Verified Partner",
            workerCount: 850,
            machineCount: 150,
            yearsInOperation: 45
        }
    });

    const isLast = i === products.length - 1;
    // Handle apostrophes in names/subtitles
    const safeName = p.name.replace(/'/g, "''");
    const safeSubtitle = p.subtitle.replace(/'/g, "''");

    return `('${p.id}', NOW(), NOW(), '11111111-1111-1111-1111-111111111111', '${safeName}', '${safeSubtitle}', '${p.hsnCode}', '${p.sku}', '${p.productFamily}', 'REV-1.0', NOW(), ARRAY['/images/product.png'], '/images/product.png', 99, 'verified', '${tradeTerms.replace(/'/g, "''")}'::jsonb, '${matSpecs.replace(/'/g, "''")}'::jsonb, '${p.slug}')${isLast ? ';' : ','}`;
});

sql += values.join('\n');

fs.writeFileSync('scripts/seed-50-sports-skus.sql', sql);
console.log('Successfully generated scripts/seed-50-sports-skus.sql');
