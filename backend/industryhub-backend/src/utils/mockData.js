// Fallback mock data for IndustryHub backend when Supabase is offline or empty

const mockCategories = [
  {
    id: 1,
    name: 'Cutting Tools',
    slug: 'cutting-tools',
    description: 'End mills, drills, inserts, and CNC cutting tools',
    icon: 'scissors',
    display_order: 1,
    sku_count: 2180,
    subcategories: [
      { id: 101, name: 'End Mills', slug: 'end-mills', description: 'Solid carbide and HSS end mills', display_order: 1 },
      { id: 102, name: 'Drills', slug: 'drills', description: 'Twist drills, step drills, centre drills', display_order: 2 },
      { id: 103, name: 'Inserts', slug: 'inserts', description: 'Carbide turning and milling inserts', display_order: 3 },
      { id: 104, name: 'Taps & Dies', slug: 'taps-dies', description: 'Machine taps, hand taps, and die sets', display_order: 4 }
    ]
  },
  {
    id: 2,
    name: 'Pneumatics',
    slug: 'pneumatics',
    description: 'Cylinders, valves, fittings, and air tools',
    icon: 'wind',
    display_order: 2,
    sku_count: 1240,
    subcategories: [
      { id: 201, name: 'Cylinders', slug: 'cylinders', description: 'Compact and standard pneumatic cylinders', display_order: 1 },
      { id: 202, name: 'Valves', slug: 'valves', description: 'Solenoid valves, directional control valves', display_order: 2 },
      { id: 203, name: 'Fittings', slug: 'fittings', description: 'Push-in, compression, and quick-connect', display_order: 3 }
    ]
  },
  {
    id: 3,
    name: 'Motors & Drives',
    slug: 'motors',
    description: 'AC/DC motors, servo motors, VFD drives, and stepper drives',
    icon: 'cpu',
    display_order: 3,
    sku_count: 860,
    subcategories: [
      { id: 301, name: 'Servo Motors', slug: 'servo-motors', description: 'Precision AC servo motors', display_order: 1 },
      { id: 302, name: 'VFD Drives', slug: 'vfd-drives', description: 'Variable frequency drives', display_order: 2 }
    ]
  },
  {
    id: 4,
    name: 'Fasteners & Hardware',
    slug: 'fasteners',
    description: 'Bolts, nuts, screws, hex fasteners, and anchor bolts',
    icon: 'tool',
    display_order: 4,
    sku_count: 4200,
    subcategories: [
      { id: 401, name: 'Hex Bolts', slug: 'hex-bolts', description: 'High-tensile SS and MS hex bolts', display_order: 1 },
      { id: 402, name: 'Socket Head Screws', slug: 'socket-screws', description: 'Allen cap screws', display_order: 2 }
    ]
  },
  {
    id: 5,
    name: 'Bearings & Linear',
    slug: 'bearings',
    description: 'Ball bearings, linear guide rails, ball screws, and pillow blocks',
    icon: 'circle',
    display_order: 5,
    sku_count: 3400,
    subcategories: [
      { id: 501, name: 'Linear Rails', slug: 'linear-rails', description: 'HIWIN / THK linear guide rails', display_order: 1 },
      { id: 502, name: 'Ball Bearings', slug: 'ball-bearings', description: 'Deep groove ball bearings', display_order: 2 }
    ]
  },
  {
    id: 6,
    name: 'Automation & Robotics',
    slug: 'automation',
    description: 'PLC modules, HMI panels, sensors, and industrial robotics',
    icon: 'activity',
    display_order: 6,
    sku_count: 640,
    subcategories: [
      { id: 601, name: 'PLC Controllers', slug: 'plc-controllers', description: 'Programmable logic controllers', display_order: 1 },
      { id: 602, name: 'HMI Touchscreens', slug: 'hmi-touchscreens', description: 'Human-machine interfaces', display_order: 2 }
    ]
  },
  {
    id: 7,
    name: 'Sensors & Instrumentation',
    slug: 'sensors',
    description: 'Proximity sensors, photoelectric sensors, and temperature controllers',
    icon: 'disc',
    display_order: 7,
    sku_count: 980,
    subcategories: [
      { id: 701, name: 'Inductive Sensors', slug: 'inductive-sensors', description: 'Metal sensing proximity switches', display_order: 1 }
    ]
  },
  {
    id: 8,
    name: 'Packaging Machinery',
    slug: 'packaging',
    description: 'Strapping machines, sealing machines, and conveyor components',
    icon: 'box',
    display_order: 8,
    sku_count: 320,
    subcategories: [
      { id: 801, name: 'Sealing Equipment', slug: 'sealers', description: 'Impulse and band sealers', display_order: 1 }
    ]
  }
];

const mockVendors = [
  {
    id: 1,
    name: 'A-One Fasteners',
    slug: 'a-one-fasteners',
    initials: 'AF',
    location: 'Vatva, Ahmedabad',
    since_year: 2010,
    description: 'Leading manufacturer and stockist of industrial grade fasteners, bolts, nuts, and custom hardware in Vatva GIDC.',
    gst_number: '24AAAAI1234A1Z1',
    phone: '+91 98765 11111',
    email: 'sales@aonefasteners.com',
    is_verified: true,
    rating: 4.8,
    review_count: 120,
    product_count: 45,
    specialties: ['Bolts', 'Nuts', 'Screws', 'Hex Fasteners', 'Anchor Bolts', 'Stainless Grade Hardware']
  },
  {
    id: 2,
    name: 'Precision Motion Tech',
    slug: 'precision-motion-tech',
    initials: 'PM',
    location: 'Naroda, Ahmedabad',
    since_year: 2015,
    description: 'Specialized distributor of CNC precision motion components, linear rails, ball screws, and flexible shaft couplings.',
    gst_number: '24BBBBB2345B1Z2',
    phone: '+91 98765 22222',
    email: 'info@precisionmotion.in',
    is_verified: true,
    rating: 4.9,
    review_count: 84,
    product_count: 32,
    specialties: ['Linear Rails', 'Ball Screws', 'CNC Components', 'Precision Shafts & Couplings']
  },
  {
    id: 3,
    name: 'Vatva Automation Systems',
    slug: 'vatva-automation-systems',
    initials: 'VA',
    location: 'Vatva GIDC, Ahmedabad',
    since_year: 2012,
    description: 'System integrator and supplier for Siemens, Mitsubishi, and Delta PLC drives, HMI panels, and automation panels.',
    gst_number: '24CCCCC3456C1Z3',
    phone: '+91 98765 33333',
    email: 'support@vatvaautomation.com',
    is_verified: true,
    rating: 4.6,
    review_count: 61,
    product_count: 28,
    specialties: ['PLC Programming', 'HMI Panels', 'VFD Drives', 'Servo Systems', 'Panel Building']
  },
  {
    id: 4,
    name: 'Shree CNC Tools',
    slug: 'shree-cnc-tools',
    initials: 'SC',
    location: 'Kathwada, Ahmedabad',
    since_year: 2018,
    description: 'Authorized dealer of Kennametal, TaeguTec, and Korloy carbide inserts, solid carbide end mills, and toolholders.',
    gst_number: '24DDDDD4567D1Z4',
    phone: '+91 98765 44444',
    email: 'contact@shreecnctools.in',
    is_verified: true,
    rating: 4.7,
    review_count: 103,
    product_count: 50,
    specialties: ['Carbide Insert Tools', 'Milling Cutters', 'Drills', 'Thread Taps', 'Boring Bars']
  }
];

const mockProducts = [
  {
    id: 'prod-1',
    name: 'Linear Guide Rail HGR20',
    slug: 'linear-guide-rail-hgr20',
    brand: 'HIWIN',
    description: 'Width: 20mm · Length: 300–2000mm · High precision Class P linear guide rail for CNC machines.',
    base_price: 2450,
    moq: 1,
    moq_unit: 'm',
    stock_status: 'in_stock',
    rating: 4.9,
    review_count: 48,
    is_featured: true,
    category_slug: 'bearings',
    subcategory_slug: 'linear-rails',
    vendor_slug: 'precision-motion-tech',
    vendor_name: 'Precision Motion Tech',
    image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=280&fit=crop',
    specs: [
      { id: 1, spec_name: 'Rail Width', spec_value: '20 mm' },
      { id: 2, spec_name: 'Accuracy Class', spec_value: 'Class P (Precision)' },
      { id: 3, spec_name: 'Material', spec_value: 'Bearing Steel CF53' },
      { id: 4, spec_name: 'Mounting Type', spec_value: 'Top Mounting Bolt' }
    ],
    price_tiers: [
      { id: 1, min_quantity: 1, price_per_unit: 2450 },
      { id: 2, min_quantity: 5, price_per_unit: 2200 },
      { id: 3, min_quantity: 10, price_per_unit: 2000 }
    ]
  },
  {
    id: 'prod-2',
    name: 'Ball Screw Assembly BSS1205',
    slug: 'ball-screw-assembly-bss1205',
    brand: 'THK',
    description: 'Dia: 12mm · Lead: 5mm · C7 Grade precision ground ball screw with preloaded single nut.',
    base_price: 3800,
    moq: 1,
    moq_unit: 'set',
    stock_status: 'in_stock',
    rating: 4.8,
    review_count: 31,
    is_featured: true,
    category_slug: 'bearings',
    subcategory_slug: 'linear-rails',
    vendor_slug: 'precision-motion-tech',
    vendor_name: 'Precision Motion Tech',
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
    specs: [
      { id: 1, spec_name: 'Shaft Diameter', spec_value: '12 mm' },
      { id: 2, spec_name: 'Lead', spec_value: '5 mm' },
      { id: 3, spec_name: 'Grade', spec_value: 'C7 Ground' }
    ]
  },
  {
    id: 'prod-3',
    name: 'AC Servo Motor 1.5kW',
    slug: 'ac-servo-motor-1-5kw',
    brand: 'Siemens',
    description: '1500W · 3000 RPM · IP65 · Flange 90mm with absolute 20-bit optical encoder.',
    base_price: 18500,
    moq: 1,
    moq_unit: 'unit',
    stock_status: 'in_stock',
    rating: 5.0,
    review_count: 72,
    is_featured: true,
    category_slug: 'motors',
    subcategory_slug: 'servo-motors',
    vendor_slug: 'vatva-automation-systems',
    vendor_name: 'Vatva Automation Systems',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=280&fit=crop',
    specs: [
      { id: 1, spec_name: 'Rated Power', spec_value: '1.5 kW (1500W)' },
      { id: 2, spec_name: 'Rated Speed', spec_value: '3000 RPM' },
      { id: 3, spec_name: 'Protection Rating', spec_value: 'IP65' }
    ]
  },
  {
    id: 'prod-4',
    name: 'Carbide End Mill 4-Flute',
    slug: 'carbide-end-mill-4-flute',
    brand: 'Kennametal',
    description: 'Dia: 6–20mm · TiAlN Coated · Suitable for milling hardened steel up to HRC 65.',
    base_price: 750,
    moq: 5,
    moq_unit: 'pcs',
    stock_status: 'in_stock',
    rating: 4.9,
    review_count: 56,
    is_featured: true,
    category_slug: 'cutting-tools',
    subcategory_slug: 'end-mills',
    vendor_slug: 'shree-cnc-tools',
    vendor_name: 'Shree CNC Tools',
    image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=280&fit=crop',
    specs: [
      { id: 1, spec_name: 'Number of Flutes', spec_value: '4 Flutes' },
      { id: 2, spec_name: 'Coating', spec_value: 'TiAlN (Titanium Aluminium Nitride)' },
      { id: 3, spec_name: 'Hardness Range', spec_value: 'Up to HRC 65' }
    ]
  },
  {
    id: 'prod-5',
    name: 'Deep Groove Ball Bearing 6205-2RS',
    slug: 'deep-groove-ball-bearing-6205-2rs',
    brand: 'SKF',
    description: '6205-2RS · ID: 25mm · OD: 52mm · Width: 15mm with rubber seals on both sides.',
    base_price: 320,
    moq: 10,
    moq_unit: 'pcs',
    stock_status: 'in_stock',
    rating: 4.7,
    review_count: 89,
    is_featured: true,
    category_slug: 'bearings',
    subcategory_slug: 'ball-bearings',
    vendor_slug: 'precision-motion-tech',
    vendor_name: 'Precision Motion Tech',
    image_url: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&h=280&fit=crop'
  },
  {
    id: 'prod-6',
    name: 'FX3G Series PLC Module',
    slug: 'fx3g-series-plc-module',
    brand: 'Mitsubishi',
    description: '24 I/O (14 Digital Inputs, 10 Relay Outputs) · RS-485 Built-in · 100-240V AC.',
    base_price: 14200,
    moq: 1,
    moq_unit: 'unit',
    stock_status: 'in_stock',
    rating: 4.9,
    review_count: 34,
    is_featured: true,
    category_slug: 'automation',
    subcategory_slug: 'plc-controllers',
    vendor_slug: 'vatva-automation-systems',
    vendor_name: 'Vatva Automation Systems',
    image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=280&fit=crop'
  }
];

module.exports = {
  mockCategories,
  mockVendors,
  mockProducts
};
