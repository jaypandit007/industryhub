-- ============================================================
--  IndustryHub — Seed Data
--  Run AFTER schema.sql in Supabase → SQL Editor
-- ============================================================

-- ── 1. CATEGORIES ────────────────────────────────────────────
INSERT INTO categories (name, slug, description, icon, display_order) VALUES
('Cutting Tools',            'cutting-tools',        'End mills, drills, inserts, and more',               'scissors',    1),
('Pneumatics',               'pneumatics',           'Cylinders, valves, fittings, and air tools',          'wind',        2),
('Hydraulics',               'hydraulics',           'Pumps, cylinders, valves, and hoses',                 'droplet',     3),
('Bearings & Transmission',  'bearings',             'Ball bearings, roller bearings, chains, and belts',   'circle',      4),
('Abrasives',                'abrasives',            'Grinding wheels, sandpaper, and polishing compounds',  'zap',         5),
('Safety & PPE',             'safety-ppe',           'Helmets, gloves, safety glasses, and workwear',       'shield',      6),
('Measuring Instruments',    'measuring-instruments','Calipers, micrometers, gauges, and CMM tools',        'ruler',       7),
('Fasteners',                'fasteners',            'Bolts, nuts, washers, and specialty fasteners',       'tool',        8);

-- ── 2. SUBCATEGORIES ─────────────────────────────────────────
-- Cutting Tools
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(1, 'End Mills',         'end-mills',         'Solid carbide and HSS end mills',            1),
(1, 'Drills',            'drills',            'Twist drills, step drills, centre drills',   2),
(1, 'Inserts',           'inserts',           'Carbide turning and milling inserts',         3),
(1, 'Reamers',           'reamers',           'HSS and carbide reamers',                    4),
(1, 'Taps & Dies',       'taps-dies',         'Machine taps, hand taps, and die sets',      5);

-- Pneumatics
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(2, 'Cylinders',         'cylinders',         'Compact and standard pneumatic cylinders',   1),
(2, 'Valves',            'valves',            'Solenoid valves, directional control valves', 2),
(2, 'Fittings',          'fittings',          'Push-in, compression, and quick-connect',    3),
(2, 'Air Tools',         'air-tools',         'Impact wrenches, ratchets, grinders',        4);

-- Hydraulics
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(3, 'Hydraulic Pumps',   'hydraulic-pumps',   'Gear pumps, vane pumps, piston pumps',       1),
(3, 'Hydraulic Cylinders','hydraulic-cylinders','Tie rod and welded hydraulic cylinders',   2),
(3, 'Hydraulic Valves',  'hydraulic-valves',  'Pressure relief, check, and flow control',   3),
(3, 'Hoses & Fittings',  'hoses-fittings',    'High-pressure hoses and JIC fittings',       4);

-- Bearings & Transmission
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(4, 'Ball Bearings',     'ball-bearings',     'Deep groove, angular contact bearings',      1),
(4, 'Roller Bearings',   'roller-bearings',   'Cylindrical, tapered, spherical roller',     2),
(4, 'Chains & Sprockets','chains-sprockets',  'Roller chains and matching sprockets',        3),
(4, 'V-Belts & Pulleys', 'vbelts-pulleys',    'Classical, wedge, and narrow V-belts',       4);

-- Abrasives
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(5, 'Grinding Wheels',   'grinding-wheels',   'Bench, surface, and cylindrical grinding',   1),
(5, 'Flap Discs',        'flap-discs',        'Aluminium oxide and zirconia flap discs',    2),
(5, 'Sandpaper & Rolls', 'sandpaper',         'Coated abrasive sheets and rolls',           3);

-- Safety & PPE
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(6, 'Head Protection',   'head-protection',   'Safety helmets and bump caps',               1),
(6, 'Eye Protection',    'eye-protection',    'Safety glasses, goggles, and face shields',  2),
(6, 'Hand Protection',   'hand-protection',   'Cut-resistant, chemical, and general gloves', 3),
(6, 'Foot Protection',   'foot-protection',   'Safety shoes and gumboots',                  4);

-- Measuring Instruments
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(7, 'Calipers',          'calipers',          'Vernier, digital, and dial calipers',         1),
(7, 'Micrometers',       'micrometers',       'Outside, inside, and depth micrometers',      2),
(7, 'Dial Gauges',       'dial-gauges',       'Dial test indicators and comparators',        3);

-- Fasteners
INSERT INTO subcategories (category_id, name, slug, description, display_order) VALUES
(8, 'Hex Bolts & Nuts',  'hex-bolts-nuts',    'Grade 8.8 and 10.9 hex bolts and nuts',      1),
(8, 'Allen Screws',      'allen-screws',      'Socket head cap screws in all sizes',         2),
(8, 'Washers',           'washers',           'Flat, spring, and locking washers',           3);

-- ── 3. VENDORS ───────────────────────────────────────────────
INSERT INTO vendors (name, slug, initials, location, since_year, description, gst_number, phone, is_verified, rating, review_count, specialties) VALUES
(
  'Precision Motion Tech',
  'precision-motion-tech',
  'PM',
  'Vatva GIDC, Ahmedabad',
  2008,
  'Specialists in solid carbide cutting tools and CNC machining consumables. Authorized distributor for multiple international brands with same-day dispatch from stock.',
  '24AAXCP1234F1ZK',
  '+91 99090 11111',
  TRUE, 4.8, 127,
  ARRAY['Solid Carbide Tooling', 'CNC Consumables', 'Milling', 'Drilling']
),
(
  'Gujarat Pneumatics Hub',
  'gujarat-pneumatics-hub',
  'GP',
  'Naroda GIDC, Ahmedabad',
  2011,
  'Complete pneumatic solutions for automation. Stockists of Festo, SMC, and Janatics products. Expert technical support for system design and troubleshooting.',
  '24BBBGP5678G2ZA',
  '+91 98250 22222',
  TRUE, 4.6, 89,
  ARRAY['Pneumatics', 'Automation', 'Festo', 'SMC', 'Janatics']
),
(
  'Vatva Bearing House',
  'vatva-bearing-house',
  'VB',
  'Vatva GIDC, Ahmedabad',
  2003,
  'Largest bearing stockist in GIDC with over 5,000 SKUs in stock. Authorized dealer for SKF, FAG, NTN, and Timken. Expert in heavy-duty industrial applications.',
  '24CCCVB9012H3ZB',
  '+91 97260 33333',
  TRUE, 4.7, 203,
  ARRAY['Bearings', 'SKF', 'FAG', 'NTN', 'Timken', 'Transmission']
),
(
  'Safety First Supplies',
  'safety-first-supplies',
  'SF',
  'Odhav GIDC, Ahmedabad',
  2015,
  'Complete PPE and safety solutions for manufacturing environments. Certified products meeting IS and CE standards. Bulk supply for factories and construction.',
  '24DDDSF3456I4ZC',
  '+91 96010 44444',
  TRUE, 4.5, 61,
  ARRAY['Safety', 'PPE', 'IS Certified', 'CE Certified', 'Workwear']
),
(
  'Hydro Power Systems',
  'hydro-power-systems',
  'HP',
  'Changodar GIDC, Ahmedabad',
  2006,
  'Industrial hydraulic components and systems. Design, supply, and service of hydraulic power packs. Distributor for Parker Hannifin and Bosch Rexroth in Gujarat.',
  '24EEEHP7890J5ZD',
  '+91 94270 55555',
  TRUE, 4.9, 74,
  ARRAY['Hydraulics', 'Parker', 'Bosch Rexroth', 'Power Packs', 'System Design']
),
(
  'Measure Right Instruments',
  'measure-right-instruments',
  'MR',
  'Naroda GIDC, Ahmedabad',
  2012,
  'Precision measurement instruments for quality control. Authorized calibration centre. Stocking Mitutoyo, Sylvac, and local brands for every measurement need.',
  '24FFFMR2345K6ZE',
  '+91 93760 66666',
  TRUE, 4.7, 48,
  ARRAY['Measuring Instruments', 'Mitutoyo', 'Calibration', 'Quality Control', 'CMM']
);

-- ── 4. PRODUCTS ──────────────────────────────────────────────

-- Cutting Tools - End Mills
INSERT INTO products (name, slug, brand, description, vendor_id, category_id, subcategory_id, base_price, moq, moq_unit, stock_status, rating, review_count, is_featured) VALUES
(
  '4-Flute Solid Carbide End Mill 6mm',
  'end-mill-carbide-6mm-4flute-vulcan',
  'Vulcan',
  'Premium 4-flute solid carbide end mill for high-speed milling of steel and stainless. TiAlN coated for superior heat resistance and tool life. Suitable for CNC machining centres.',
  1, 1, 1, 640.00, 1, 'piece', 'ready_stock', 4.7, 38, TRUE
),
(
  '2-Flute Solid Carbide End Mill 10mm',
  'end-mill-carbide-10mm-2flute-vulcan',
  'Vulcan',
  '2-flute solid carbide end mill for aluminium and non-ferrous metals. Polished flutes for excellent chip evacuation. Ideal for slotting and profile milling.',
  1, 1, 1, 890.00, 1, 'piece', 'ready_stock', 4.6, 24, TRUE
),
(
  'HSS End Mill Set 4-Piece (6/8/10/12mm)',
  'end-mill-hss-set-4pc-stalco',
  'Stalco',
  'High-speed steel end mill set with 4 flutes. Suitable for general-purpose milling of mild steel, cast iron, and plastics. Bright finish.',
  1, 1, 1, 1250.00, 1, 'set', 'ready_stock', 4.3, 15, FALSE
),

-- Cutting Tools - Drills
(
  'Solid Carbide Twist Drill 3mm',
  'drill-carbide-3mm-vulcan',
  'Vulcan',
  'Solid carbide jobber drill for hard materials. 130° point angle, TiN coated. For use on CNC machining centres and high-speed drill presses.',
  1, 1, 2, 320.00, 5, 'piece', 'ready_stock', 4.5, 42, FALSE
),
(
  'HSS-Co Drill Set 1–13mm (25 Piece)',
  'drill-hss-co-set-25pc-stalco',
  'Stalco',
  'Cobalt HSS drill set for stainless steel and hard alloys. Gold finish, 135° split point for fast penetration and reduced walking.',
  1, 1, 2, 2800.00, 1, 'set', '2_3_days', 4.4, 19, FALSE
),

-- Pneumatics - Cylinders
(
  'Double-Acting Pneumatic Cylinder 50mm Bore x 100mm Stroke',
  'cylinder-double-acting-50x100-janatics',
  'Janatics',
  'Compact double-acting pneumatic cylinder with magnetic piston for sensor compatibility. Anodised aluminium body, stainless steel piston rod. ISO 15552 compliant.',
  2, 2, 6, 1850.00, 1, 'piece', 'ready_stock', 4.6, 56, TRUE
),
(
  'Double-Acting Pneumatic Cylinder 32mm Bore x 50mm Stroke',
  'cylinder-double-acting-32x50-janatics',
  'Janatics',
  'Compact series double-acting cylinder. Ideal for tight spaces in automation and assembly lines. With auto-drain and adjustable cushioning.',
  2, 2, 6, 1250.00, 1, 'piece', 'ready_stock', 4.5, 33, FALSE
),

-- Pneumatics - Valves
(
  '5/2 Single Solenoid Valve 24VDC G1/4"',
  'valve-5-2-solenoid-24vdc-festo',
  'Festo',
  'Monoblock 5/2 way single solenoid valve with spring return. 24VDC coil, G1/4" port, direct acting. Suitable for cylinder directional control.',
  2, 2, 7, 2400.00, 1, 'piece', 'ready_stock', 4.8, 29, TRUE
),

-- Bearings
(
  'Deep Groove Ball Bearing 6205-2RS',
  'bearing-6205-2rs-skf',
  'SKF',
  'Deep groove ball bearing with two rubber seals. Pre-greased, maintenance-free. C3 internal clearance. Suitable for electric motors, pumps, and general machinery.',
  3, 4, 15, 380.00, 1, 'piece', 'ready_stock', 4.9, 112, TRUE
),
(
  'Deep Groove Ball Bearing 6204-ZZ',
  'bearing-6204-zz-skf',
  'SKF',
  'Deep groove ball bearing with two steel shields. Suitable for high-speed applications. Pre-greased, standard internal clearance.',
  3, 4, 15, 290.00, 1, 'piece', 'ready_stock', 4.8, 87, FALSE
),
(
  'Taper Roller Bearing 30208',
  'bearing-30208-timken',
  'Timken',
  'Single row taper roller bearing for combined radial and axial loads. Separable design for easy assembly. For gearboxes, axles, and heavy machinery.',
  3, 4, 16, 1450.00, 1, 'piece', '2_3_days', 4.7, 34, TRUE
),

-- Safety & PPE
(
  'Safety Helmet ISI Mark Yellow (Ratchet)',
  'helmet-isi-yellow-ratchet-karam',
  'Karam',
  'Thermoplastic safety helmet with ratchet suspension. ISI marked IS 2925:1984. Ventilated shell for comfort. Suitable for construction and manufacturing.',
  4, 6, 20, 285.00, 1, 'piece', 'ready_stock', 4.4, 67, FALSE
),
(
  'Safety Glasses Anti-Scratch Clear Lens',
  'glasses-anti-scratch-clear-uvex',
  'Uvex',
  'Wraparound safety spectacles with clear anti-scratch, anti-fog lenses. CE EN 166 certified. Lightweight polycarbonate frame. Suitable for grinding and machining.',
  4, 6, 21, 195.00, 1, 'piece', 'ready_stock', 4.5, 41, FALSE
),
(
  'Cut-Resistant Gloves Level 5 (Pair)',
  'gloves-cut-resistant-level5-ansell',
  'Ansell',
  'HPPE cut-resistant gloves with polyurethane palm coating. EN 388 Level 5 cut resistance. Touchscreen compatible. Sizes S to XL available.',
  4, 6, 22, 450.00, 1, 'pair', 'ready_stock', 4.6, 29, FALSE
),

-- Measuring Instruments
(
  'Digital Vernier Caliper 150mm',
  'caliper-digital-150mm-mitutoyo',
  'Mitutoyo',
  'Absolute digimatic caliper with large LCD display. Resolution 0.01mm, accuracy ±0.02mm. Stainless steel with carbide tipped jaws. IP67 rated.',
  6, 7, 25, 3200.00, 1, 'piece', 'ready_stock', 4.9, 95, TRUE
),
(
  'Outside Micrometer 0-25mm',
  'micrometer-outside-0-25mm-mitutoyo',
  'Mitutoyo',
  'Digital outside micrometer with ratchet stop and lock. Resolution 0.001mm, accuracy ±0.002mm. Includes standard reference bar and case.',
  6, 7, 26, 4500.00, 1, 'piece', 'ready_stock', 4.8, 51, TRUE
),

-- Hydraulics
(
  'Gear Pump 11cc/rev SAE B Mount',
  'hydraulic-pump-gear-11cc-parker',
  'Parker',
  'Aluminium gear pump for medium pressure hydraulic systems. 11cc/rev displacement, max 250 bar, max 3000 RPM. SAE B 2-bolt flange mount. For power packs and mobile hydraulics.',
  5, 3, 10, 8500.00, 1, 'piece', '2_3_days', 4.7, 22, TRUE
),
(
  'Hydraulic Pressure Relief Valve 3/8" BSP',
  'hydraulic-valve-relief-38bsp-parker',
  'Parker',
  'Direct-acting pressure relief valve, adjustable 10–210 bar. 3/8" BSP ports, pilot operated. For system overpressure protection.',
  5, 3, 12, 2800.00, 1, 'piece', 'ready_stock', 4.6, 18, FALSE
),

-- Abrasives
(
  'Flap Disc 115mm x 22mm 60 Grit Zirconia',
  'flap-disc-115mm-60grit-norton',
  'Norton',
  'Zirconia alumina flap disc for stainless steel and hard alloys. Type 29 (conical) for aggressive stock removal. 115mm x 22.2mm bore, max 13,300 RPM.',
  3, 5, 18, 85.00, 10, 'piece', 'ready_stock', 4.4, 76, FALSE
),

-- Fasteners
(
  'Hex Bolt M10 x 50mm Grade 8.8 (Pack of 50)',
  'bolt-hex-m10-50mm-gr88-pack50',
  'Unbrex',
  'Zinc plated hex bolt M10 x 50mm, Grade 8.8. IS 1364 compliant. Pack of 50 pieces. Suitable for structural and machinery assembly.',
  3, 8, 28, 320.00, 1, 'pack', 'ready_stock', 4.5, 44, FALSE
);

-- ── 5. PRODUCT IMAGES ────────────────────────────────────────
-- Using placeholder image URLs — replace with your actual Cloudflare R2/Supabase Storage URLs
INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
(1, '/images/products/end-mill-6mm-1.jpg', TRUE, 1),
(1, '/images/products/end-mill-6mm-2.jpg', FALSE, 2),
(2, '/images/products/end-mill-10mm-1.jpg', TRUE, 1),
(3, '/images/products/end-mill-set-1.jpg', TRUE, 1),
(4, '/images/products/drill-3mm-1.jpg', TRUE, 1),
(5, '/images/products/drill-set-25pc-1.jpg', TRUE, 1),
(6, '/images/products/cylinder-50x100-1.jpg', TRUE, 1),
(6, '/images/products/cylinder-50x100-2.jpg', FALSE, 2),
(7, '/images/products/cylinder-32x50-1.jpg', TRUE, 1),
(8, '/images/products/valve-solenoid-1.jpg', TRUE, 1),
(9, '/images/products/bearing-6205-2rs-1.jpg', TRUE, 1),
(10, '/images/products/bearing-6204-zz-1.jpg', TRUE, 1),
(11, '/images/products/bearing-30208-1.jpg', TRUE, 1),
(12, '/images/products/helmet-yellow-1.jpg', TRUE, 1),
(13, '/images/products/glasses-clear-1.jpg', TRUE, 1),
(14, '/images/products/gloves-cut5-1.jpg', TRUE, 1),
(15, '/images/products/caliper-digital-1.jpg', TRUE, 1),
(15, '/images/products/caliper-digital-2.jpg', FALSE, 2),
(16, '/images/products/micrometer-25mm-1.jpg', TRUE, 1),
(17, '/images/products/pump-gear-11cc-1.jpg', TRUE, 1),
(18, '/images/products/valve-relief-1.jpg', TRUE, 1),
(19, '/images/products/flap-disc-115mm-1.jpg', TRUE, 1),
(20, '/images/products/bolt-hex-m10-1.jpg', TRUE, 1);

-- ── 6. PRODUCT SPECS ─────────────────────────────────────────
-- 6mm End Mill
INSERT INTO product_specs (product_id, spec_name, spec_value, display_order) VALUES
(1, 'Diameter',        '6 mm',            1),
(1, 'Number of Flutes','4',               2),
(1, 'Overall Length',  '57 mm',           3),
(1, 'Flute Length',    '13 mm',           4),
(1, 'Shank Diameter',  '6 mm',           5),
(1, 'Material',        'Solid Carbide',   6),
(1, 'Coating',         'TiAlN',          7),
(1, 'Hardness',        '66 HRC',          8),
(1, 'Application',     'Steel, Stainless Steel, Cast Iron', 9);

-- 10mm End Mill
INSERT INTO product_specs (product_id, spec_name, spec_value, display_order) VALUES
(2, 'Diameter',        '10 mm',           1),
(2, 'Number of Flutes','2',               2),
(2, 'Overall Length',  '72 mm',           3),
(2, 'Flute Length',    '22 mm',           4),
(2, 'Shank Diameter',  '10 mm',           5),
(2, 'Material',        'Solid Carbide',   6),
(2, 'Coating',         'Uncoated (Bright)',7),
(2, 'Application',     'Aluminium, Brass, Copper', 8);

-- Cylinder 50x100
INSERT INTO product_specs (product_id, spec_name, spec_value, display_order) VALUES
(6, 'Bore Diameter',     '50 mm',          1),
(6, 'Stroke',            '100 mm',         2),
(6, 'Action',            'Double Acting',  3),
(6, 'Rod Diameter',      '16 mm',          4),
(6, 'Max Pressure',      '10 bar',         5),
(6, 'Port Size',         'G1/8"',          6),
(6, 'Body Material',     'Aluminium',      7),
(6, 'Rod Material',      'Stainless Steel',8),
(6, 'Standard',          'ISO 15552',      9);

-- SKF Bearing 6205-2RS
INSERT INTO product_specs (product_id, spec_name, spec_value, display_order) VALUES
(9, 'Bore Diameter',     '25 mm',          1),
(9, 'Outer Diameter',    '52 mm',          2),
(9, 'Width',             '15 mm',          3),
(9, 'Seal Type',         'Rubber Seal (2RS)', 4),
(9, 'Internal Clearance','C3',             5),
(9, 'Dynamic Load Rating','14.0 kN',       6),
(9, 'Static Load Rating', '7.8 kN',        7),
(9, 'Max RPM',           '12,000',         8),
(9, 'Brand Origin',      'Sweden',         9);

-- Mitutoyo Caliper
INSERT INTO product_specs (product_id, spec_name, spec_value, display_order) VALUES
(15, 'Range',           '0–150 mm',        1),
(15, 'Resolution',      '0.01 mm',         2),
(15, 'Accuracy',        '±0.02 mm',        3),
(15, 'Display',         'LCD Digital',     4),
(15, 'IP Rating',       'IP67',            5),
(15, 'Material',        'Stainless Steel', 6),
(15, 'Jaw Type',        'Carbide Tipped',  7),
(15, 'Battery',         'SR44 x 1',        8);

-- Parker Gear Pump
INSERT INTO product_specs (product_id, spec_name, spec_value, display_order) VALUES
(17, 'Displacement',    '11 cc/rev',       1),
(17, 'Max Pressure',    '250 bar',         2),
(17, 'Max Speed',       '3000 RPM',        3),
(17, 'Port Size',       'SAE #8',          4),
(17, 'Flange Mount',    'SAE B 2-bolt',    5),
(17, 'Rotation',        'CW (from shaft)', 6),
(17, 'Body Material',   'Aluminium',       7),
(17, 'Fluid',           'Hydraulic Oil HLP 32-68', 8);

-- ── 7. PRICE TIERS ───────────────────────────────────────────
-- 6mm End Mill (tiered carbide pricing)
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(1, 1,   640.00),
(1, 10,  589.00),
(1, 50,  538.00),
(1, 100, 499.00);

-- 10mm End Mill
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(2, 1,  890.00),
(2, 10, 820.00),
(2, 50, 749.00);

-- HSS End Mill Set
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(3, 1, 1250.00),
(3, 5, 1150.00),
(3, 20, 1050.00);

-- Carbide Drill 3mm (pack pricing)
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(4, 5,   320.00),
(4, 25,  289.00),
(4, 100, 259.00);

-- HSS-Co Drill Set
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(5, 1,  2800.00),
(5, 5,  2600.00),
(5, 20, 2400.00);

-- Janatics Cylinder 50x100
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(6, 1,  1850.00),
(6, 5,  1720.00),
(6, 20, 1600.00);

-- Janatics Cylinder 32x50
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(7, 1,  1250.00),
(7, 5,  1150.00),
(7, 20, 1060.00);

-- Festo Solenoid Valve
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(8, 1,  2400.00),
(8, 5,  2200.00),
(8, 20, 2050.00);

-- SKF 6205-2RS
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(9, 1,   380.00),
(9, 10,  349.00),
(9, 50,  320.00),
(9, 500, 299.00);

-- SKF 6204-ZZ
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(10, 1,   290.00),
(10, 10,  265.00),
(10, 50,  245.00),
(10, 500, 228.00);

-- Timken 30208
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(11, 1,  1450.00),
(11, 5,  1350.00),
(11, 20, 1260.00);

-- Safety Helmet
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(12, 1,   285.00),
(12, 10,  259.00),
(12, 50,  239.00),
(12, 200, 219.00);

-- Safety Glasses
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(13, 1,   195.00),
(13, 10,  175.00),
(13, 50,  159.00),
(13, 200, 145.00);

-- Cut Resistant Gloves
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(14, 1,   450.00),
(14, 10,  410.00),
(14, 50,  379.00);

-- Mitutoyo Caliper
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(15, 1,  3200.00),
(15, 5,  2950.00),
(15, 20, 2750.00);

-- Mitutoyo Micrometer
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(16, 1,  4500.00),
(16, 5,  4200.00),
(16, 20, 3900.00);

-- Parker Gear Pump
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(17, 1,  8500.00),
(17, 3,  7900.00),
(17, 10, 7400.00);

-- Parker Relief Valve
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(18, 1,  2800.00),
(18, 5,  2600.00),
(18, 20, 2400.00);

-- Norton Flap Disc
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(19, 10,  85.00),
(19, 50,  75.00),
(19, 200, 68.00),
(19, 500, 62.00);

-- Hex Bolt Pack
INSERT INTO price_tiers (product_id, min_quantity, price_per_unit) VALUES
(20, 1,  320.00),
(20, 10, 295.00),
(20, 50, 275.00);

-- ── ALSO: add password_hash column to buyers table ───────────
-- (Supabase doesn't show this in the schema above but auth needs it)
ALTER TABLE buyers ADD COLUMN IF NOT EXISTS password_hash TEXT;

-- ============================================================
--  DONE — Seed complete.
--  All 6 vendors, 8 categories, 30 subcategories,
--  20 products with specs, images, and price tiers loaded.
-- ============================================================
