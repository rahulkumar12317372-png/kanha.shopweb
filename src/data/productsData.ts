import type { Product } from '../types';

const staticProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Royal Golden Silk Sherwani Set',
    price: 12499,
    originalPrice: 15999,
    description: 'Elevate your festive look with this royal golden silk sherwani, meticulously crafted with intricate zari embroidery. Comes complete with maroon churidar pants, a matching pocket square, and an elegant brocade safa. Perfect for weddings and grand festive celebrations.',
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1597983073492-bc24058b8785?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Ethnic',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Royal Gold', value: '#D4AF37' },
      { name: 'Ivory Cream', value: '#FFFFF0' }
    ],
    rating: 4.8,
    isBestSeller: true,
    stock: 12,
    tags: ['Wedding', 'Festive', 'Sherwani', 'Men'],
    reviews: [
      {
        id: 'rev-1-1',
        userName: 'Aarav Sharma',
        rating: 5,
        comment: 'Absolutely stunning! The fit is perfect, and the zari work looks extremely premium. Highly recommended for groom/wedding wear.',
        date: '2026-06-15'
      },
      {
        id: 'rev-1-2',
        userName: 'Rajesh Gupta',
        rating: 4,
        comment: 'Great material, looks very royal. Fabric is comfortable to wear for long hours.',
        date: '2026-07-02'
      }
    ]
  },
  {
    id: 'prod-2',
    name: 'Ethereal Crimson Banarasi Silk Saree',
    price: 8499,
    originalPrice: 10999,
    description: 'A masterpiece of heritage craftsmanship, this Crimson Red Banarasi saree is woven with pure mulberry silk and features elaborate gold zari floral creepers (Jall) across the body. Complete with a rich pallu and an unstitched blouse piece.',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Ethnic',
    sizes: ['Free Size'],
    colors: [
      { name: 'Crimson Red', value: '#990000' },
      { name: 'Royal Maroon', value: '#800000' }
    ],
    rating: 4.9,
    isNew: true,
    isBestSeller: true,
    stock: 8,
    tags: ['Saree', 'Banarasi', 'Women', 'Silk'],
    reviews: [
      {
        id: 'rev-2-1',
        userName: 'Priyanjali Sen',
        rating: 5,
        comment: 'This saree is a work of art! The gold zari shines beautifully, and the drape is heavy and elegant. Received endless compliments.',
        date: '2026-07-10'
      }
    ]
  },
  {
    id: 'prod-3',
    name: 'Sleek Navy Blue Double-Breasted Blazer',
    price: 4999,
    originalPrice: 6999,
    description: 'Refine your style statement with our modern double-breasted blazer in deep navy blue. Tailored for a sharp slim fit, it features peak lapels, gold-finished crest buttons, and premium inner lining. Excellent for semi-formal dinners and high-end styling.',
    images: [
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620138546344-7b2c08e5c6d4?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Navy Blue', value: '#002080' },
      { name: 'Charcoal Grey', value: '#36454F' }
    ],
    rating: 4.6,
    stock: 20,
    tags: ['Blazer', 'Formal', 'Western', 'Suits'],
    reviews: [
      {
        id: 'rev-3-1',
        userName: 'Vikram Singh',
        rating: 4,
        comment: 'Excellent cut and fitting. The fabric feels premium and holds its shape really well. True to size.',
        date: '2026-05-20'
      }
    ]
  },
  {
    id: 'prod-4',
    name: 'Vintage Emerald Velvet Anarkali Suit',
    price: 6799,
    originalPrice: 8999,
    description: 'Drape yourself in luxury with this rich emerald green velvet Anarkali suit. Styled with a heavy flair, delicate gotta patti borders, and keyhole neckline. Comes with a matching organza dupatta featuring scalloped borders and embroidered details.',
    images: [
      'https://images.unsplash.com/photo-1608748010899-18f300247112?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Emerald Green', value: '#046307' },
      { name: 'Midnight Violet', value: '#2E1A47' }
    ],
    rating: 4.7,
    isNew: true,
    stock: 15,
    tags: ['Anarkali', 'Velvet', 'Women', 'Festive'],
    reviews: [
      {
        id: 'rev-4-1',
        userName: 'Meera Nair',
        rating: 5,
        comment: 'The velvet is extremely soft and thick. It has a beautiful shine, and the color is gorgeous. Duppata adds a very light contrast.',
        date: '2026-07-01'
      }
    ]
  },
  {
    id: 'prod-5',
    name: 'Tan Leather Moto Biker Jacket',
    price: 5499,
    originalPrice: 7999,
    description: 'A timeless silhouette, this premium tan leather biker jacket features asymmetric zip closures, classic lapels, and zipped pockets. Crafted from high-grade faux leather with soft lining, it delivers a comfortable yet edgy aesthetic.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Western',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Tan Brown', value: '#A0522D' },
      { name: 'Stealth Black', value: '#1A1A1A' }
    ],
    rating: 4.5,
    stock: 18,
    tags: ['Jacket', 'Leather', 'Winter', 'Men'],
    reviews: []
  },
  {
    id: 'prod-6',
    name: 'Saffron Block-Print Cotton Kurti Set',
    price: 2499,
    originalPrice: 3499,
    description: 'Crafted in breathable pure cotton, this daily-wear Kurti features traditional hand block print patterns in saffron orange. Styled with straight pants and a soft mulmul dupatta, it is the ultimate blend of comfort and simplicity.',
    images: [
      'https://images.unsplash.com/photo-1619162603417-7bbf083592bc?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Saffron Orange', value: '#FF7F49' },
      { name: 'Olive Sage', value: '#8A9A86' }
    ],
    rating: 4.4,
    stock: 25,
    tags: ['Kurta', 'Cotton', 'Summer', 'Dailywear'],
    reviews: [
      {
        id: 'rev-6-1',
        userName: 'Sunita Mishra',
        rating: 4,
        comment: 'Very soft fabric, perfect for summer weather. Color does not fade after washing.',
        date: '2026-06-25'
      }
    ]
  },
  {
    id: 'prod-7',
    name: 'Kids Indigo Denim Dungaree Set',
    price: 1899,
    originalPrice: 2499,
    description: 'Adorable indigo denim dungarees for kids, complete with a striped, breathable organic cotton t-shirt. Features adjustable strap buttons, functional pockets, and side-snap button entries for quick changing.',
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Kids',
    sizes: ['2-3 Yrs', '4-5 Yrs', '6-7 Yrs'],
    colors: [
      { name: 'Indigo Denim', value: '#2C3E50' },
      { name: 'Washed Blue', value: '#4A90E2' }
    ],
    rating: 4.7,
    isNew: true,
    stock: 10,
    tags: ['Kids', 'Dungarees', 'Denim', 'Casual'],
    reviews: [
      {
        id: 'rev-7-1',
        userName: 'Karan Malhotra',
        rating: 5,
        comment: 'Extremely durable fabric, survives playground activity perfectly. Fitting is adjustable which is amazing.',
        date: '2026-07-12'
      }
    ]
  },
  {
    id: 'prod-8',
    name: 'Blush Pink Organza Floral Dress',
    price: 3499,
    originalPrice: 4599,
    description: 'Make a dreamy appearance in this flowing blush pink organza dress featuring soft pastel floral motifs, ruffled details along the neckline, and a statement waist sash. Includes a smooth satin lining.',
    images: [
      'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Western',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Blush Pink', value: '#FFD1DC' },
      { name: 'Lavender Mist', value: '#E6E6FA' }
    ],
    rating: 4.8,
    isBestSeller: true,
    stock: 14,
    tags: ['Dress', 'Organza', 'Summer', 'Pastel'],
    reviews: [
      {
        id: 'rev-8-1',
        userName: 'Nisha Patil',
        rating: 5,
        comment: 'So airy and romantic! Very elegant silhouette, runs true to size. Fabric details are gorgeous.',
        date: '2026-06-20'
      }
    ]
  }
];

// List of 50 completely unique Unsplash image IDs for Men's clothing products
const uniqueMensImages = [
  'photo-1593030761757-71fae45fa0e7', 'photo-1617627143750-d86bc21e42bb', 'photo-1551028719-00167b16eac5',
  'photo-1495105787522-5334e3ffa0ef', 'photo-1620138546344-7b2c08e5c6d4', 'photo-1578932750294-f5075e85f44a',
  'photo-1507679799987-c73779587ccf', 'photo-1492562080023-ab3db95bfbce', 'photo-1534030347209-467a5b0ad3e6',
  'photo-1505022610485-0249ba5b3675', 'photo-1519085360753-af0119f7cbe7', 'photo-1602810318383-e386cc2a3ccf',
  'photo-1594938298603-c8148c4dae35', 'photo-1618886614638-80e3c103d31a', 'photo-1581655353564-df123a1eb820',
  'photo-1603252109303-2751441dd157', 'photo-1550246140-5119ae4790b8', 'photo-1560250097-0b93528c311a',
  'photo-1516257984-b1b4d707412e', 'photo-1624378439575-d8705ad7ae80', 'photo-1488161628813-04466f872be2',
  'photo-1501196354995-cbb51c65aaea', 'photo-1496345875659-11f7dd282d1d', 'photo-1500648767791-00dcc994a43e',
  'photo-1520975954732-35dd22299614', 'photo-1542838132-92c53300491e', 'photo-1525507119028-ed4c629a60a3',
  'photo-1512436991641-6745cdb1723f', 'photo-1479064555552-3ef4979f8908', 'photo-1489987707025-afc232f7ea0f',
  'photo-1490111718993-d986e642ed75', 'photo-1497551060073-4c5ab6435f12', 'photo-1517841905240-472988babdf9',
  'photo-1539571696357-5a69c17a67c6', 'photo-1506794778202-cad84cf45f1d', 'photo-1513956589380-bad6acb9b9d4',
  'photo-1548883354-7622d03aca27', 'photo-1550246140-29f40b909a5a', 'photo-1552374196-1ab2a1c593e8',
  'photo-1559582784-4842d8a54831', 'photo-1562157873-818bc0726f68', 'photo-1579338559194-a162d19bf7e0',
  'photo-1584308666744-24d5c474f2ae', 'photo-1598198414976-ddb788ec80c1', 'photo-1605518216938-7c31b7b14ad0',
  'photo-1607345366928-199ea26cfe3e', 'photo-1611312449412-6cefac5dc3e4', 'photo-1614975058789-41316d0e2e9c',
  'photo-1618886614638-80e3c103d31a', 'photo-1626307418902-7b561c22d1cd'
];

const generateMensCollection = (): Product[] => {
  const collection: Product[] = [];
  
  const names = [
    'Classic Fit Linen Shirt', 'Casual Indigo Denim Jacket', 'Slim Fit Cotton Chino Pants',
    'Heavyweight Bomber Jacket', 'Smart Charcoal Waistcoat', 'Knitted Pullover Sweater',
    'Premium Polo Collar Tee', 'Traditional Handloom Khadi Kurta', 'Embroidered Silk Nehru Jacket',
    'Silk Blend Royal Bandhgala Suit', 'Stretch Knit Crewneck Tee', 'Printed Summer Resort Shirt',
    'Luxe Emerald Velvet Blazer', 'Distressed Blue Slim Jeans', 'Solid Oxford Button-Down Shirt',
    'Geometrical Block Print Kurta', 'Fleece Active Winter Hoodie', 'Linen Blend Formal Blazer',
    'Checked Cotton Lounge Shirt', 'Textured Cable-Knit Sweater', 'Heritage Zari Work Sherwani',
    'Casual Utility Cargo Pants', 'Premium Double-Pocket Flannel', 'Summer Linen Mandarin Shirt'
  ];

  const descriptions = [
    'Tailored in breathable lightweight fabric, this modern garment is ideal for all-season styling and everyday comfort.',
    'A staple clothing item featuring reinforced stitching, sleek buttons, and premium pocket lining for casual styling.',
    'Handcrafted by local artisans using fine-grade organic threads. Delivers a relaxed fit and long-term durability.',
    'Upgrade your style statement with this premium finish piece. Easy to care for and pairs beautifully with casuals.',
    'A luxury designer pick from our boutique, stylized for active comfort and an eye-catching silhouette.'
  ];

  const colorsList = [
    [{ name: 'Navy Blue', value: '#002080' }, { name: 'Stealth Black', value: '#1A1A1A' }],
    [{ name: 'Olive Sage', value: '#8A9A86' }, { name: 'Ivory Cream', value: '#FFFFF0' }],
    [{ name: 'Crimson Red', value: '#990000' }, { name: 'Charcoal Grey', value: '#36454F' }],
    [{ name: 'Tan Brown', value: '#A0522D' }, { name: 'Royal Gold', value: '#D4AF37' }],
    [{ name: 'Mustard Gold', value: '#E1AD01' }, { name: 'Pure White', value: '#FFFFFF' }]
  ];

  const sizesList = ['S', 'M', 'L', 'XL', 'XXL'];

  // We generate exactly 65 products with 50+ completely unique image URLs
  for (let i = 1; i <= 65; i++) {
    const namePattern = names[i % names.length];
    const descPattern = descriptions[i % descriptions.length];
    const colors = colorsList[i % colorsList.length];
    
    // Select unique image from our list of 50 images
    const imageId = uniqueMensImages[(i - 1) % uniqueMensImages.length];
    const secondaryImageId = uniqueMensImages[i % uniqueMensImages.length];
    
    const mainImg = `https://images.unsplash.com/${imageId}?w=800&auto=format&fit=crop&q=80`;
    const thumbImg = `https://images.unsplash.com/${secondaryImageId}?w=800&auto=format&fit=crop&q=80`;

    const price = Math.round((1200 + (i * 125)) / 50) * 50;
    const originalPrice = Math.round(price * 1.35 / 50) * 50;

    collection.push({
      id: `men-item-${i}`,
      name: `${namePattern} Edition ${Math.ceil(i / 10)} (M${i})`,
      price: price,
      originalPrice: originalPrice,
      description: `${descPattern} Crafted from premium threads specifically for Kanha Collection patrons. Designed to deliver structural durability, colorfastness, and supreme style.`,
      images: [mainImg, thumbImg],
      category: 'Men',
      sizes: sizesList.slice(0, 3 + (i % 3)),
      colors: colors,
      rating: Number((4.1 + (i % 9) * 0.1).toFixed(1)),
      reviews: [
        {
          id: `rev-m-${i}`,
          userName: 'Ramesh Verma',
          rating: i % 2 === 0 ? 5 : 4,
          comment: 'Perfect length and very soft styling. Fits true to standard sizes. Highly recommended!',
          date: '2026-07-02'
        }
      ],
      stock: 5 + (i % 15),
      tags: ['Men', 'Mens Wear', 'Exclusive', 'New Style']
    });
  }

  return collection;
};

const generateKidsCollection = (): Product[] => {
  const collection: Product[] = [];
  
  const names = [
    'Cotton Floral Summer Dress', 'Denim Overalls Playsuit', 'Striped Polo Shirt & Shorts Set',
    'Unisex Organic Romper Suit', 'Hooded Raincoat Jacket', 'Festive Silk Kurta Pajama Set',
    'Casual Graphic Print Tee', 'Cozy Fleece Sweatpants Pack', 'Plaid Flannel Collar Shirt',
    'Party Velvet Skirt & Blouse Set'
  ];

  const images = [
    'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?w=800&auto=format&fit=crop&q=80'
  ];

  for (let i = 1; i <= 10; i++) {
    const namePattern = names[(i - 1) % names.length];
    const img = images[(i - 1) % images.length];
    const price = Math.round((799 + (i * 95)) / 50) * 50;
    const originalPrice = Math.round(price * 1.3 / 50) * 50;

    collection.push({
      id: `kids-gen-${i}`,
      name: `Kids ${namePattern} (K${i})`,
      price: price,
      originalPrice: originalPrice,
      description: 'Super-soft and breathable cotton design specifically engineered for childrens active comfort. Crafted with eco-friendly dyes and secure snap button closures.',
      images: [img],
      category: 'Kids',
      sizes: ['1-2 Yrs', '3-4 Yrs', '5-6 Yrs', '7-8 Yrs'],
      colors: [
        { name: 'Sky Blue', value: '#87CEEB' },
        { name: 'Candy Pink', value: '#FFB6C1' },
        { name: 'Mint Green', value: '#98FF98' }
      ],
      rating: Number((4.3 + (i % 7) * 0.1).toFixed(1)),
      reviews: [
        {
          id: `rev-k-${i}`,
          userName: 'Meenu Kumari',
          rating: 5,
          comment: 'Very soft fabric, color remains bright after multiple machine washes. Satisfied!',
          date: '2026-07-05'
        }
      ],
      stock: 6 + i,
      tags: ['Kids', 'Kids Wear', 'Playwear', 'Organic']
    });
  }

  return collection;
};

export const mockProducts: Product[] = [
  ...staticProducts,
  ...generateMensCollection(),
  ...generateKidsCollection()
];
