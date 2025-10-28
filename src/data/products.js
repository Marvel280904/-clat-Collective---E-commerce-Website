export const Gender = {
  MEN: 'men',
  WOMEN: 'women'
}

export const Category = {
  TOPS: 'tops',
  BOTTOMS: 'bottoms',
  SHOES: 'shoes',
  ACCESSORIES: 'accessories'
}

export const SubCategory = {
  TSHIRT: 'tshirt',
  SHIRT: 'shirt',
  SWEATER: 'sweater',
  JACKET: 'jacket',
  JEANS: 'jeans',
  TROUSERS: 'trousers',
  SNEAKERS: 'sneakers',
  FORMAL_SHOES: 'formal-shoes',
  BAGS: 'bags',
  BELTS: 'belts'
}

export const products = [
  // Men's Tops
  {
    id: 'm-ts-001',
    name: 'Essential White Tee',
    price: 45,
    originalPrice: 60,
    gender: 'men',
    category: 'tops',
    subCategory: 'tshirt',
    images: [
      'https://images.unsplash.com/photo-1542219550-b1b13a6a29eb?w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    ],
    description: 'Premium cotton t-shirt with a modern slim fit. Perfect for everyday wear with superior comfort and breathability.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Navy', hex: '#1e3a8a' },
    ],
    rating: 4.8,
    reviews: 234,
    isNewArrival: true,
    material: '100% Premium Cotton',
    care: ['Machine wash cold', 'Tumble dry low', 'Do not bleach'],
  },
  {
    id: 'm-sh-001',
    name: 'Classic Oxford Shirt',
    price: 89,
    gender: 'men',
    category: 'tops',
    subCategory: 'shirt',
    images: [
      'https://images.unsplash.com/photo-1760040803894-165c1f834c0f?w=800',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800',
    ],
    description: 'Timeless oxford shirt crafted from fine cotton. Features button-down collar and chest pocket.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Light Blue', hex: '#93c5fd' },
    ],
    rating: 4.9,
    reviews: 187,
    isBestSeller: true,
    material: 'Premium Oxford Cotton',
    care: ['Dry clean recommended', 'Iron on medium heat'],
  },
  {
    id: 'm-sw-001',
    name: 'Merino Wool Sweater',
    price: 145,
    gender: 'men',
    category: 'tops',
    subCategory: 'sweater',
    images: [
      'https://images.unsplash.com/photo-1759229874914-c1ffdb3ebd0c?w=800',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800',
    ],
    description: 'Luxurious merino wool sweater with ribbed cuffs and hem. Soft, warm, and incredibly comfortable.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Beige', hex: '#d4c5b0' },
      { name: 'Navy', hex: '#1e3a8a' },
      { name: 'Charcoal', hex: '#4a5568' },
    ],
    rating: 4.9,
    reviews: 156,
    isFeatured: true,
    isBestSeller: true,
    material: '100% Merino Wool',
    care: ['Hand wash cold', 'Lay flat to dry', 'Do not wring'],
  },
  {
    id: 'm-jk-001',
    name: 'Premium Leather Jacket',
    price: 399,
    originalPrice: 499,
    gender: 'men',
    category: 'tops',
    subCategory: 'jacket',
    images: [
      'https://images.unsplash.com/photo-1562751361-8839562e351b?w=800',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
    ],
    description: 'Genuine leather jacket with classic biker design. Features asymmetric zip and multiple pockets.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#92400e' },
    ],
    rating: 5.0,
    reviews: 89,
    isFeatured: true,
    material: '100% Genuine Leather',
    care: ['Professional leather cleaning', 'Condition regularly'],
  },

  // Men's Bottoms
  {
    id: 'm-jn-001',
    name: 'Slim Fit Denim',
    price: 98,
    gender: 'men',
    category: 'bottoms',
    subCategory: 'jeans',
    images: [
      'https://images.unsplash.com/photo-1686518528774-31014e028eb3?w=800',
      'https://images.unsplash.com/photo-1541840031508-326b77c9a17e?w=800',
    ],
    description: 'Modern slim-fit jeans in premium stretch denim. Comfortable all-day wear with classic styling.',
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Dark Wash', hex: '#1e293b' },
      { name: 'Light Wash', hex: '#94a3b8' },
    ],
    rating: 4.7,
    reviews: 312,
    isBestSeller: true,
    material: '98% Cotton, 2% Elastane',
    care: ['Machine wash cold', 'Tumble dry low'],
  },
  {
    id: 'm-tr-001',
    name: 'Tailored Chinos',
    price: 79,
    gender: 'men',
    category: 'bottoms',
    subCategory: 'trousers',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
    ],
    description: 'Versatile chino trousers with a modern tapered fit. Perfect for both casual and smart-casual occasions.',
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Khaki', hex: '#a3845e' },
      { name: 'Navy', hex: '#1e3a8a' },
      { name: 'Stone', hex: '#cbd5e1' },
    ],
    rating: 4.6,
    reviews: 198,
    isNewArrival: true,
    material: '97% Cotton, 3% Spandex',
    care: ['Machine wash cold', 'Iron as needed'],
  },

  // Men's Shoes
  {
    id: 'm-sn-001',
    name: 'Classic White Sneakers',
    price: 129,
    gender: 'men',
    category: 'shoes',
    subCategory: 'sneakers',
    images: [
      'https://images.unsplash.com/photo-1718882703813-5b18d074242a?w=800',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
    ],
    description: 'Minimalist leather sneakers with premium comfort insole. A wardrobe essential that pairs with everything.',
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
    ],
    rating: 4.8,
    reviews: 445,
    isBestSeller: true,
    isFeatured: true,
    material: 'Premium Leather Upper',
    care: ['Wipe clean with damp cloth', 'Air dry only'],
  },
  {
    id: 'm-fs-001',
    name: 'Oxford Dress Shoes',
    price: 189,
    gender: 'men',
    category: 'shoes',
    subCategory: 'formal-shoes',
    images: [
      'https://images.unsplash.com/photo-1760331339913-da9637154477?w=800',
      'https://images.unsplash.com/photo-1614252235316-8c857d38d0e4?w=800',
    ],
    description: 'Handcrafted oxford shoes in premium leather. Traditional brogue detailing with modern comfort.',
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#92400e' },
    ],
    rating: 4.9,
    reviews: 167,
    isFeatured: true,
    material: 'Full Grain Leather',
    care: ['Polish regularly', 'Use shoe trees'],
  },

  // Women's Tops
  {
    id: 'w-ts-001',
    name: 'Relaxed Cotton Tee',
    price: 42,
    gender: 'women',
    category: 'tops',
    subCategory: 'tshirt',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800',
    ],
    description: 'Soft cotton tee with a relaxed fit. Effortlessly chic and comfortable for everyday wear.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Blush', hex: '#fecaca' },
    ],
    rating: 4.7,
    reviews: 289,
    isNewArrival: true,
    material: '100% Organic Cotton',
    care: ['Machine wash cold', 'Tumble dry low'],
  },
  {
    id: 'w-sh-001',
    name: 'Silk Blend Blouse',
    price: 125,
    gender: 'women',
    category: 'tops',
    subCategory: 'shirt',
    images: [
      'https://images.unsplash.com/photo-1624206112918-f140f087f9b5?w=800',
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800',
    ],
    description: 'Elegant silk blend blouse with delicate button details. Perfect for professional and evening wear.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Ivory', hex: '#faf5f0' },
      { name: 'Navy', hex: '#1e3a8a' },
    ],
    rating: 4.8,
    reviews: 143,
    isFeatured: true,
    material: '70% Silk, 30% Viscose',
    care: ['Dry clean only', 'Steam iron on low'],
  },
  {
    id: 'w-sw-001',
    name: 'Cashmere Cardigan',
    price: 189,
    originalPrice: 245,
    gender: 'women',
    category: 'tops',
    subCategory: 'sweater',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
    ],
    description: 'Luxurious cashmere cardigan with button closure. Lightweight warmth and timeless elegance.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Camel', hex: '#d4a574' },
      { name: 'Gray', hex: '#9ca3af' },
      { name: 'Cream', hex: '#fef3c7' },
    ],
    rating: 5.0,
    reviews: 92,
    isBestSeller: true,
    isFeatured: true,
    material: '100% Cashmere',
    care: ['Hand wash cold', 'Lay flat to dry'],
  },

  // Women's Bottoms
  {
    id: 'w-jn-001',
    name: 'High-Rise Skinny Jeans',
    price: 95,
    gender: 'women',
    category: 'bottoms',
    subCategory: 'jeans',
    images: [
      'https://images.unsplash.com/photo-1541840031508-326b77c9a17e?w=800',
      'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=800',
    ],
    description: 'Flattering high-rise skinny jeans in stretch denim. All-day comfort with a sleek silhouette.',
    sizes: ['24', '26', '28', '30', '32'],
    colors: [
      { name: 'Dark Denim', hex: '#1e293b' },
      { name: 'Black', hex: '#000000' },
    ],
    rating: 4.6,
    reviews: 367,
    isBestSeller: true,
    material: '92% Cotton, 6% Polyester, 2% Elastane',
    care: ['Machine wash cold', 'Hang dry'],
  },
  {
    id: 'w-tr-001',
    name: 'Wide-Leg Trousers',
    price: 110,
    gender: 'women',
    category: 'bottoms',
    subCategory: 'trousers',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
    ],
    description: 'Sophisticated wide-leg trousers with high waist. Modern and elegant for professional settings.',
    sizes: ['24', '26', '28', '30', '32'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Beige', hex: '#d4c5b0' },
      { name: 'Charcoal', hex: '#4a5568' },
    ],
    rating: 4.7,
    reviews: 201,
    isNewArrival: true,
    material: '95% Polyester, 5% Spandex',
    care: ['Dry clean recommended'],
  },

  // Women's Shoes
  {
    id: 'w-sn-001',
    name: 'Leather Court Sneakers',
    price: 119,
    gender: 'women',
    category: 'shoes',
    subCategory: 'sneakers',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',
    ],
    description: 'Classic court sneakers in premium leather. Versatile and comfortable for everyday wear.',
    sizes: ['5', '6', '7', '8', '9', '10'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Blush Pink', hex: '#fecaca' },
    ],
    rating: 4.8,
    reviews: 312,
    isBestSeller: true,
    material: 'Premium Leather',
    care: ['Wipe clean', 'Air dry'],
  },
]

export const categoryLabels = {
  [Category.TOPS]: 'Tops',
  [Category.BOTTOMS]: 'Bottoms',
  [Category.SHOES]: 'Shoes',
  [Category.ACCESSORIES]: 'Accessories',
}

export const subCategoryLabels = {
  [SubCategory.TSHIRT]: 'T-Shirts',
  [SubCategory.SHIRT]: 'Shirts',
  [SubCategory.SWEATER]: 'Sweaters',
  [SubCategory.JACKET]: 'Jackets',
  [SubCategory.JEANS]: 'Jeans',
  [SubCategory.TROUSERS]: 'Trousers',
  [SubCategory.SNEAKERS]: 'Sneakers',
  [SubCategory.FORMAL_SHOES]: 'Dress Shoes',
  [SubCategory.BAGS]: 'Bags',
  [SubCategory.BELTS]: 'Belts',
}

// Helper functions
export const getProductsByGender = (gender) => {
  return products.filter(p => p.gender === gender)
}

export const getProductsByCategory = (gender, category) => {
  return products.filter(p => p.gender === gender && p.category === category)
}

export const getProductsBySubCategory = (gender, subCategory) => {
  return products.filter(p => p.gender === gender && p.subCategory === subCategory)
}

export const getNewArrivals = (limit = 8) => {
  return products.filter(p => p.isNewArrival).slice(0, limit)
}

export const getBestSellers = (limit = 8) => {
  return products.filter(p => p.isBestSeller).slice(0, limit)
}

export const getFeaturedProducts = () => {
  return products.filter(p => p.isFeatured)
}

export const getProductById = (id) => {
  return products.find(p => p.id === id)
}