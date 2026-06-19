import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'shirt-1',
    name: 'Acme Circles T-Shirt',
    description: 'Premium cotton shirt with geometric artwork. Soft-touch fabric. Unisex fit.',
    price: 20.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Blue', hex: '#2563EB' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    stock: 25,
    rating: 4.5,
    reviews: 128,
    featured: true
  },
  {
    id: 'shirt-2',
    name: 'Geometric Pattern Tee',
    description: 'Abstract geometric pattern on soft cotton. Modern art inspired design.',
    price: 18.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80',
      'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&q=80',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Red', hex: '#EF4444' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: 20,
    rating: 4.2,
    reviews: 34,
    featured: false
  },
  {
    id: 'shirt-3',
    name: 'Minimalist Logo Tee',
    description: 'Clean design with subtle logo placement. Everyday essential piece.',
    price: 22.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gray', hex: '#808080' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 35,
    rating: 4.6,
    reviews: 89,
    featured: true
  },
  {
    id: 'shirt-4',
    name: 'Vintage Wash Tee',
    description: 'Pre-washed for a lived-in feel. Retro vibes with modern comfort.',
    price: 25.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=800&q=80',
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80',
      'https://images.unsplash.com/photo-1544441892-794166f1e3be?w=800&q=80'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Sand', hex: '#C2B280' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 15,
    rating: 4.4,
    reviews: 56,
    featured: false
  },
  {
    id: 'shirt-5',
    name: 'Striped Oxford Shirt',
    description: 'Classic striped pattern on premium oxford cotton. Smart casual essential.',
    price: 28.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
      'https://images.unsplash.com/photo-1598033129183-c4f50d736b10?w=800&q=80',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80'
    ],
    colors: [
      { name: 'Blue Stripe', hex: '#4169E1' },
      { name: 'Pink Stripe', hex: '#FFC0CB' },
      { name: 'Gray Stripe', hex: '#808080' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 22,
    rating: 4.3,
    reviews: 67,
    featured: false
  },
  {
    id: 'shirt-6',
    name: 'Pocket Detail Tee',
    description: 'Minimalist tee with chest pocket detail. Perfect for layering.',
    price: 19.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Olive', hex: '#808000' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: 28,
    rating: 4.1,
    reviews: 23,
    featured: false
  },
  {
    id: 'shirt-7',
    name: 'Linen Blend Shirt',
    description: 'Lightweight linen-cotton blend for breathable comfort. Summer essential.',
    price: 32.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
      'https://images.unsplash.com/photo-1598033129183-c4f50d736b10?w=800&q=80',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80'
    ],
    colors: [
      { name: 'Natural', hex: '#FAEBD7' },
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Sage', hex: '#BCB88A' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 18,
    rating: 4.7,
    reviews: 91,
    featured: true
  },
  {
    id: 'shirt-8',
    name: 'Graphic Print Tee',
    description: 'Bold graphic print on heavyweight cotton. Statement piece.',
    price: 24.00,
    category: 'shirts',
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80',
      'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&q=80',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 12,
    rating: 4.5,
    reviews: 78,
    featured: false
  },

  {
    id: 'hoodie-1',
    name: 'Urban Grid Hoodie',
    description: 'Warm fleece hoodie with modern grid pattern. Oversized fit. Street style.',
    price: 45.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=800&q=80',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gray', hex: '#808080' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 15,
    rating: 4.8,
    reviews: 89,
    featured: true
  },
  {
    id: 'hoodie-2',
    name: 'Premium Logo Hoodie',
    description: 'Heavyweight cotton hoodie with raised logo print. Streetwear essential.',
    price: 55.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
      'https://images.unsplash.com/photo-1609873814058-e89267b6e2e6?w=800&q=80',
      'https://images.unsplash.com/photo-1572495641004-28421ae29fbb?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Olive', hex: '#808000' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 10,
    rating: 4.9,
    reviews: 156,
    featured: true
  },
  {
    id: 'hoodie-3',
    name: 'Color Block Hoodie',
    description: 'Bold color blocking design. Stand out from the crowd.',
    price: 50.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1578762560042-46ad127c95ea?w=800&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80'
    ],
    colors: [
      { name: 'Red/Blue', hex: '#FF0000' },
      { name: 'Green/Yellow', hex: '#00FF00' },
      { name: 'Purple/Pink', hex: '#800080' }
    ],
    sizes: ['M', 'L', 'XL'],
    stock: 8,
    rating: 4.5,
    reviews: 42,
    featured: false
  },
  {
    id: 'hoodie-4',
    name: 'Zip-Up Hoodie',
    description: 'Full-zip hoodie with metal zipper. Versatile layering piece.',
    price: 48.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=800&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gray', hex: '#808080' },
      { name: 'Brown', hex: '#8B4513' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 20,
    rating: 4.6,
    reviews: 95,
    featured: false
  },
  {
    id: 'hoodie-5',
    name: 'Cropped Hoodie',
    description: 'Trendy cropped fit hoodie. Perfect with high-waisted bottoms.',
    price: 38.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1609873814058-e89267b6e2e6?w=800&q=80',
      'https://images.unsplash.com/photo-1578762560042-46ad127c95ea?w=800&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'
    ],
    colors: [
      { name: 'Pink', hex: '#FFC0CB' },
      { name: 'Black', hex: '#000000' },
      { name: 'Lavender', hex: '#E6E6FA' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 14,
    rating: 4.4,
    reviews: 63,
    featured: false
  },
  {
    id: 'hoodie-6',
    name: 'Pullover Hoodie',
    description: 'Classic pullover design with kangaroo pocket. Timeless comfort.',
    price: 42.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80',
      'https://images.unsplash.com/photo-1572495641004-28421ae29fbb?w=800&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80'
    ],
    colors: [
      { name: 'Gray', hex: '#808080' },
      { name: 'Black', hex: '#000000' },
      { name: 'Burgundy', hex: '#800020' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 25,
    rating: 4.7,
    reviews: 134,
    featured: true
  },
  {
    id: 'hoodie-7',
    name: 'Tech Fleece Hoodie',
    description: 'Modern tech fleece fabric. Lightweight warmth with futuristic look.',
    price: 60.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Dark Green', hex: '#006400' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 7,
    rating: 4.8,
    reviews: 201,
    featured: false
  },
  {
    id: 'hoodie-8',
    name: 'Embroidered Logo Hoodie',
    description: 'Premium embroidered logo on soft brushed interior. Luxury feel.',
    price: 65.00,
    category: 'hoodies',
    images: [
      'https://images.unsplash.com/photo-1572495641004-28421ae29fbb?w=800&q=80',
      'https://images.unsplash.com/photo-1609873814058-e89267b6e2e6?w=800&q=80',
      'https://images.unsplash.com/photo-1578762560042-46ad127c95ea?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#FFFDD0' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    stock: 9,
    rating: 4.9,
    reviews: 178,
    featured: true
  },

  {
    id: 'accessory-1',
    name: 'Tech Organizer Case',
    description: 'Slim profile cable and accessory organizer. Water-resistant material.',
    price: 8.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=800&q=80',
      'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800&q=80',
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gray', hex: '#808080' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['M'],
    stock: 40,
    rating: 4.4,
    reviews: 45,
    featured: true
  },
  {
    id: 'accessory-2',
    name: 'Leather Keychain',
    description: 'Premium leather keychain with metal accents. Minimalist design.',
    price: 12.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
      'https://images.unsplash.com/photo-1605100806257-aa62dfba084b?w=800&q=80',
      'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=800&q=80'
    ],
    colors: [
      { name: 'Brown', hex: '#8B4513' },
      { name: 'Black', hex: '#000000' },
      { name: 'Tan', hex: '#D2B48C' }
    ],
    sizes: ['M'],
    stock: 60,
    rating: 4.3,
    reviews: 28,
    featured: false
  },
  {
    id: 'accessory-3',
    name: 'Phone Case Pro',
    description: 'Shock-absorbent phone case with sleek design. Military-grade protection.',
    price: 15.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80',
      'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=800&q=80',
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Clear', hex: '#FFFFFF' },
      { name: 'Blue', hex: '#2563EB' }
    ],
    sizes: ['M'],
    stock: 75,
    rating: 4.7,
    reviews: 210,
    featured: false
  },
  {
    id: 'accessory-4',
    name: 'Woven Belt',
    description: 'Elastic woven belt with metal buckle. Comfortable all-day wear.',
    price: 18.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#8B4513' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 35,
    rating: 4.2,
    reviews: 19,
    featured: false
  },
  {
    id: 'accessory-5',
    name: 'Canvas Tote Bag',
    description: 'Durable canvas tote with reinforced handles. Everyday carry essential.',
    price: 22.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&q=80',
      'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800&q=80'
    ],
    colors: [
      { name: 'Natural', hex: '#FAEBD7' },
      { name: 'Black', hex: '#000000' },
      { name: 'Olive', hex: '#808000' }
    ],
    sizes: ['M', 'L'],
    stock: 45,
    rating: 4.5,
    reviews: 87,
    featured: false
  },
  {
    id: 'accessory-6',
    name: 'Sunglasses Classic',
    description: 'Timeless aviator style with UV protection. Polarized lenses.',
    price: 28.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800&q=80'
    ],
    colors: [
      { name: 'Gold/Black', hex: '#FFD700' },
      { name: 'Silver/Blue', hex: '#C0C0C0' },
      { name: 'Black/Gray', hex: '#000000' }
    ],
    sizes: ['M'],
    stock: 30,
    rating: 4.6,
    reviews: 143,
    featured: false
  },
  {
    id: 'accessory-7',
    name: 'Minimal Watch',
    description: 'Clean face design with leather strap. Elegant timepiece.',
    price: 45.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80',
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80'
    ],
    colors: [
      { name: 'Black/Black', hex: '#000000' },
      { name: 'Brown/Tan', hex: '#8B4513' },
      { name: 'Silver/Black', hex: '#C0C0C0' }
    ],
    sizes: ['M'],
    stock: 20,
    rating: 4.8,
    reviews: 256,
    featured: true
  },
  {
    id: 'accessory-8',
    name: 'Wireless Earbuds Case',
    description: 'Protective silicone case for wireless earbuds. With carabiner clip.',
    price: 10.00,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=800&q=80',
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80',
      'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Blue', hex: '#2563EB' }
    ],
    sizes: ['M'],
    stock: 55,
    rating: 4.3,
    reviews: 67,
    featured: false
  },

  {
    id: 'mug-1',
    name: 'Ceramic Coffee Mug',
    description: 'Matte black ceramic mug. Minimalist design. Dishwasher safe.',
    price: 12.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
      'https://images.unsplash.com/photo-1577937927133-66ef06ac0d52?w=800&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Gray', hex: '#808080' }
    ],
    sizes: ['M'],
    stock: 50,
    rating: 4.6,
    reviews: 72,
    featured: false
  },
  {
    id: 'mug-2',
    name: 'Travel Tumbler',
    description: 'Insulated stainless steel tumbler. Keeps drinks hot or cold for hours.',
    price: 18.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1602491673980-73d35048c4f0?w=800&q=80',
      'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=800&q=80',
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80'
    ],
    colors: [
      { name: 'Silver', hex: '#C0C0C0' },
      { name: 'Black', hex: '#000000' },
      { name: 'Rose Gold', hex: '#B76E79' }
    ],
    sizes: ['M'],
    stock: 45,
    rating: 4.8,
    reviews: 134,
    featured: true
  },
  {
    id: 'mug-3',
    name: 'Enamel Camp Mug',
    description: 'Classic enamel mug perfect for outdoor adventures. Retro styling.',
    price: 15.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&q=80',
      'https://images.unsplash.com/photo-1478104718532-efe04cc1a3a9?w=800&q=80',
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80'
    ],
    colors: [
      { name: 'White/Blue', hex: '#FFFFFF' },
      { name: 'Green', hex: '#228B22' },
      { name: 'Red', hex: '#DC143C' }
    ],
    sizes: ['M'],
    stock: 30,
    rating: 4.5,
    reviews: 67,
    featured: false
  },
  {
    id: 'mug-4',
    name: 'Glass Tea Infuser Mug',
    description: 'Double-wall borosilicate glass with tea infuser. Elegant brewing.',
    price: 20.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
      'https://images.unsplash.com/photo-1577937927133-66ef06ac0d52?w=800&q=80'
    ],
    colors: [
      { name: 'Clear', hex: '#FFFFFF' }
    ],
    sizes: ['M', 'L'],
    stock: 25,
    rating: 4.7,
    reviews: 89,
    featured: false
  },
  {
    id: 'mug-5',
    name: 'Color-Changing Mug',
    description: 'Heat-sensitive mug that reveals design when hot. Fun and functional.',
    price: 14.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1577937927133-66ef06ac0d52?w=800&q=80',
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Blue', hex: '#2563EB' },
      { name: 'Red', hex: '#EF4444' }
    ],
    sizes: ['M'],
    stock: 40,
    rating: 4.4,
    reviews: 56,
    featured: false
  },
  {
    id: 'mug-6',
    name: 'Stackable Mug Set',
    description: 'Set of 4 stackable mugs. Space-saving design. Perfect for small kitchens.',
    price: 28.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1478104718532-efe04cc1a3a9?w=800&q=80',
      'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&q=80',
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80'
    ],
    colors: [
      { name: 'Assorted', hex: '#FF5733' }
    ],
    sizes: ['M'],
    stock: 20,
    rating: 4.3,
    reviews: 34,
    featured: false
  },
  {
    id: 'mug-7',
    name: 'Large Latte Mug',
    description: 'Extra large 20oz ceramic mug. Perfect for latte art and big drinks.',
    price: 16.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=800&q=80',
      'https://images.unsplash.com/photo-1602491673980-73d35048c4f0?w=800&q=80',
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Matte Black', hex: '#000000' },
      { name: 'Sage Green', hex: '#BCB88A' }
    ],
    sizes: ['L'],
    stock: 35,
    rating: 4.6,
    reviews: 92,
    featured: false
  },
  {
    id: 'mug-8',
    name: 'Personalized Photo Mug',
    description: 'Custom photo mug. Upload your design for a personal touch.',
    price: 18.00,
    category: 'mugs',
    images: [
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80',
      'https://images.unsplash.com/photo-1602491673980-73d35048c4f0?w=800&q=80',
      'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=800&q=80'
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' }
    ],
    sizes: ['M'],
    stock: 100,
    rating: 4.5,
    reviews: 145,
    featured: false
  },

  {
    id: 'cap-1',
    name: 'Minimalist Snapback',
    description: 'Structured cap with embroidered logo. Adjustable fit. Premium finish.',
    price: 15.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
      'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=800&q=80',
      'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Navy', hex: '#000080' },
      { name: 'Gray', hex: '#808080' }
    ],
    sizes: ['M', 'L', 'XL'],
    stock: 30,
    rating: 4.3,
    reviews: 56,
    featured: false
  },
  {
    id: 'cap-2',
    name: 'Dad Hat Classic',
    description: 'Relaxed fit dad hat with curved brim. Casual everyday wear.',
    price: 12.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&q=80',
      'https://images.unsplash.com/photo-1506993708131-b0bf29d16b76?w=800&q=80',
      'https://images.unsplash.com/photo-1474494819794-90f9664b530d?w=800&q=80'
    ],
    colors: [
      { name: 'Beige', hex: '#F5F5DC' },
      { name: 'Olive', hex: '#808000' },
      { name: 'Black', hex: '#000000' }
    ],
    sizes: ['M', 'L'],
    stock: 25,
    rating: 4.4,
    reviews: 43,
    featured: false
  },
  {
    id: 'cap-3',
    name: 'Performance Cap',
    description: 'Moisture-wicking athletic cap. Perfect for workouts and outdoor activities.',
    price: 18.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1556306535-38febf6782e7?w=800&q=80',
      'https://images.unsplash.com/photo-1492093502190-6a7d3148ca1a?w=800&q=80',
      'https://images.unsplash.com/photo-1467949575276-fcd1855b3fe8?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Blue', hex: '#2563EB' },
      { name: 'Red', hex: '#EF4444' }
    ],
    sizes: ['M', 'L', 'XL'],
    stock: 20,
    rating: 4.6,
    reviews: 78,
    featured: false
  },
  {
    id: 'cap-4',
    name: 'Trucker Cap Mesh',
    description: 'Classic trucker style with mesh back. Breathable summer essential.',
    price: 14.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1474494819794-90f9664b530d?w=800&q=80',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&q=80',
      'https://images.unsplash.com/photo-1506993708131-b0bf29d16b76?w=800&q=80'
    ],
    colors: [
      { name: 'White/Black', hex: '#FFFFFF' },
      { name: 'Red/Navy', hex: '#EF4444' },
      { name: 'Yellow/Black', hex: '#FFD700' }
    ],
    sizes: ['M', 'L'],
    stock: 35,
    rating: 4.2,
    reviews: 31,
    featured: false
  },
  {
    id: 'cap-5',
    name: 'Wool Baseball Cap',
    description: 'Premium wool blend with leather strap. Sophisticated casual wear.',
    price: 25.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&q=80',
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
      'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=800&q=80'
    ],
    colors: [
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Brown', hex: '#8B4513' },
      { name: 'Black', hex: '#000000' }
    ],
    sizes: ['M', 'L'],
    stock: 15,
    rating: 4.7,
    reviews: 89,
    featured: false
  },
  {
    id: 'cap-6',
    name: 'Five Panel Camp Cap',
    description: 'Classic 5-panel construction with nylon strap. Skate culture inspired.',
    price: 16.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1467949575276-fcd1855b3fe8?w=800&q=80',
      'https://images.unsplash.com/photo-1556306535-38febf6782e7?w=800&q=80',
      'https://images.unsplash.com/photo-1492093502190-6a7d3148ca1a?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Forest', hex: '#228B22' },
      { name: 'Burgundy', hex: '#800020' }
    ],
    sizes: ['M', 'L'],
    stock: 22,
    rating: 4.3,
    reviews: 47,
    featured: false
  },
  {
    id: 'cap-7',
    name: 'Reflective Logo Cap',
    description: 'Subtle reflective logo detail. 3M material for visibility at night.',
    price: 22.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=800&q=80',
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
      'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['M', 'L', 'XL'],
    stock: 18,
    rating: 4.5,
    reviews: 63,
    featured: false
  },
  {
    id: 'cap-8',
    name: 'Corduroy Cap',
    description: 'Soft corduroy fabric with embroidered patch. Vintage texture appeal.',
    price: 20.00,
    category: 'caps',
    images: [
      'https://images.unsplash.com/photo-1506993708131-b0bf29d16b76?w=800&q=80',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&q=80',
      'https://images.unsplash.com/photo-1474494819794-90f9664b530d?w=800&q=80'
    ],
    colors: [
      { name: 'Tan', hex: '#D2B48C' },
      { name: 'Olive', hex: '#808000' },
      { name: 'Brown', hex: '#8B4513' }
    ],
    sizes: ['M', 'L'],
    stock: 12,
    rating: 4.6,
    reviews: 74,
    featured: true
  },

  {
    id: 'sticker-1',
    name: 'Vinyl Sticker Pack',
    description: 'Set of 5 geometric design stickers. Weatherproof. Laptop safe.',
    price: 5.00,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=800&q=80',
      'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=800&q=80',
      'https://images.unsplash.com/photo-1569003339405-eaac6d6b3e53?w=800&q=80'
    ],
    colors: [
      { name: 'Multicolor', hex: '#FF5733' }
    ],
    sizes: ['M'],
    stock: 100,
    rating: 4.7,
    reviews: 93,
    featured: false
  },
  {
    id: 'sticker-2',
    name: 'Holographic Stickers',
    description: 'Iridescent holographic stickers that shine in the light. Set of 3.',
    price: 8.00,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1576765973863-bdaa463d3eb5?w=800&q=80',
      'https://images.unsplash.com/photo-1610470606338-312b4e10c6ef?w=800&q=80',
      'https://images.unsplash.com/photo-1569161819711-5a6fd5e26f8e?w=800&q=80'
    ],
    colors: [
      { name: 'Holographic', hex: '#FF69B4' }
    ],
    sizes: ['M'],
    stock: 80,
    rating: 4.8,
    reviews: 112,
    featured: true
  },
  {
    id: 'sticker-3',
    name: 'Minimal Icon Set',
    description: 'Clean, minimal icon stickers for planners and journals. Set of 10.',
    price: 6.00,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1587089879249-87bf7d2972e5?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
      'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=80'
    ],
    colors: [
      { name: 'Black/White', hex: '#000000' }
    ],
    sizes: ['M'],
    stock: 120,
    rating: 4.3,
    reviews: 45,
    featured: false
  },
  {
    id: 'sticker-4',
    name: 'Matte Die-Cut Stickers',
    description: 'Premium matte finish die-cut stickers. No white borders. Set of 4.',
    price: 7.00,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=800&q=80',
      'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=800&q=80',
      'https://images.unsplash.com/photo-1569003339405-eaac6d6b3e53?w=800&q=80'
    ],
    colors: [
      { name: 'Assorted', hex: '#FF5733' }
    ],
    sizes: ['M'],
    stock: 90,
    rating: 4.6,
    reviews: 78,
    featured: false
  },
  {
    id: 'sticker-5',
    name: 'Clear Transparent Stickers',
    description: 'Crystal clear stickers perfect for laptops and water bottles. Set of 6.',
    price: 6.50,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1569161819711-5a6fd5e26f8e?w=800&q=80',
      'https://images.unsplash.com/photo-1576765973863-bdaa463d3eb5?w=800&q=80',
      'https://images.unsplash.com/photo-1610470606338-312b4e10c6ef?w=800&q=80'
    ],
    colors: [
      { name: 'Transparent', hex: '#FFFFFF' }
    ],
    sizes: ['M'],
    stock: 75,
    rating: 4.4,
    reviews: 56,
    featured: false
  },
  {
    id: 'sticker-6',
    name: 'Vintage Logo Stickers',
    description: 'Retro-inspired logo stickers with distressed look. Set of 5.',
    price: 5.50,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
      'https://images.unsplash.com/photo-1587089879249-87bf7d2972e5?w=800&q=80',
      'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=80'
    ],
    colors: [
      { name: 'Earth Tones', hex: '#8B4513' }
    ],
    sizes: ['M'],
    stock: 65,
    rating: 4.5,
    reviews: 89,
    featured: false
  },
  {
    id: 'sticker-7',
    name: 'Glow-in-Dark Stickers',
    description: 'Charge in light, glow in darkness. Fun cosmic designs. Set of 4.',
    price: 9.00,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=80',
      'https://images.unsplash.com/photo-1587089879249-87bf7d2972e5?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80'
    ],
    colors: [
      { name: 'Glow Green', hex: '#00FF00' }
    ],
    sizes: ['M'],
    stock: 55,
    rating: 4.7,
    reviews: 134,
    featured: true
  },
  {
    id: 'sticker-8',
    name: 'Lettering Sticker Sheet',
    description: 'Alphabet and number sticker sheet. Perfect for customizing anything.',
    price: 4.00,
    category: 'stickers',
    images: [
      'https://images.unsplash.com/photo-1610470606338-312b4e10c6ef?w=800&q=80',
      'https://images.unsplash.com/photo-1576765973863-bdaa463d3eb5?w=800&q=80',
      'https://images.unsplash.com/photo-1569161819711-5a6fd5e26f8e?w=800&q=80'
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gold', hex: '#FFD700' }
    ],
    sizes: ['M'],
    stock: 150,
    rating: 4.2,
    reviews: 37,
    featured: false
  }
];