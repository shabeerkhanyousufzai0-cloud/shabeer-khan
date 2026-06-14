import { Product, User, Order } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'skechers-imported-classic',
    name: 'Imported Skechers D-Lites',
    brand: 'SKECHERS',
    category: 'Lifestyle',
    price: 135.00,
    image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=600&q=80',
    description: 'The world-famous premium sporty sneaker. Featuring imported comfort air-cooled memory foam insoles, supportive contour aesthetics, and ultra-light shock absorbing midsoles.',
    rating: 4.9,
    reviewsCount: 310,
    colors: [
      { 
        name: 'Platinum / Metallic White', 
        hex: '#FAFAFA', 
        image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=600&q=80' 
      },
      { 
        name: 'Triple Obsidian Black', 
        hex: '#111827', 
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80' 
      }
    ],
    sizes: [7, 8, 9, 10, 11, 12],
    responseFeature: 'Air-Cooled Memory Foam cushioned comfort insole.',
    breatheFeature: 'Woven athletic mesh & premium smooth leather uppers.',
    details: [
      'Imported Elite Skechers series design',
      'Air-Cooled Memory Foam cushioned comfort insole',
      '1 1/4 inch heel height built with shock absorption',
      'Flexible traction outsole with high grip control'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'cloudrunner-4',
    name: 'Cloudrunner 4.0',
    brand: 'AURA SPORT',
    category: 'Lifestyle',
    price: 180.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrJqddqsfMVGgwbAob8Z1iFtCImzyus2Mf0u5YuIap41m4Ux_KBBGIYHZXZOPPCPXW-6yKRrnzYdx4ckpUC45ja9oLras32b8K0H56DUn4UN5Wg9QEpuEYacOYEn6UsPGU-BZV-n2fDuf-LJPgC7Dr0P7DYgM9zB92uPXiVUY9NpL2oOchDl3CIru0URb2dbbKzrhuGvuMcQ7QaPxMg6KrewgLxPknw6k5xzLkoEZ4yajEcJ__y65HCQcBK5ksjo5RgcRckCv_hjA',
    description: 'A professional premium white lifestyle sneaker with elegant tan accents, crafted in cloud cushion tech.',
    rating: 4.6,
    reviewsCount: 94,
    colors: [
      { 
        name: 'Pure White / Tan Accent', 
        hex: '#FFFFFF', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrJqddqsfMVGgwbAob8Z1iFtCImzyus2Mf0u5YuIap41m4Ux_KBBGIYHZXZOPPCPXW-6yKRrnzYdx4ckpUC45ja9oLras32b8K0H56DUn4UN5Wg9QEpuEYacOYEn6UsPGU-BZV-n2fDuf-LJPgC7Dr0P7DYgM9zB92uPXiVUY9NpL2oOchDl3CIru0URb2dbbKzrhuGvuMcQ7QaPxMg6KrewgLxPknw6k5xzLkoEZ4yajEcJ__y65HCQcBK5ksjo5RgcRckCv_hjA' 
      },
      { 
        name: 'Charcoal Black', 
        hex: '#374151', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkhtU2CXs3WCOXLqOe_zQHbo8Wy2lqUzwcVpJa-ScH5onzRYHSnRxA5cCqMCyJdpKeJeVLMaz_xELxLglAB3tDTCEljWrupFaqXDBx002GRf_01UwkWGkVDh0ZK7F1t2Sp7WGXy8m85bJkEgldnBgQNzLAhasdugTe88fMwNr6WWHpXuFAnLSmBBOImkwbwLIIv9l00s8ZMGhayfIdGAaGrNvdplZxrbEjBpy7_tpNcfeLyit_PRYjJiUkUafJ1RL6jN6UtDS7VSE' 
      }
    ],
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: 'neon-flux-high',
    name: 'Neon Flux High',
    brand: 'IMPACT LABS',
    category: 'Limited Drops',
    price: 245.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdeJf1E-V3jbOAqx5KIgd1qFzbzwTBwxY5JVa4A99uKcsTyI3-Amo2T9EnsPdwxsqEr6broIzwRRInOaJKwflJZTnBcPwPkV52GCUzwoB5VAq4bmH1ufRWaLeHBuoqKfy3tR83mUip9A24gy9DhoMZSo8dxsHENxQAw79sQtY8KPKTjpoSEe_T2xlqvKO5km7hq-pcVGGDsH66MKTMFYyWwG0GMJQ6VJceralA1_89RvZIK9p-2ysZZjiXic_Qm3w1JyJoUNpzS_I',
    description: 'Vibrant, high-performance athletic footwear in bold electric purple and energetic neon yellow, perfect for limited-drop enthusiasts.',
    rating: 4.9,
    reviewsCount: 61,
    colors: [
      { 
        name: 'Electric Purple / Neon Yellow', 
        hex: '#7E22CE', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdeJf1E-V3jbOAqx5KIgd1qFzbzwTBwxY5JVa4A99uKcsTyI3-Amo2T9EnsPdwxsqEr6broIzwRRInOaJKwflJZTnBcPwPkV52GCUzwoB5VAq4bmH1ufRWaLeHBuoqKfy3tR83mUip9A24gy9DhoMZSo8dxsHENxQAw79sQtY8KPKTjpoSEe_T2xlqvKO5km7hq-pcVGGDsH66MKTMFYyWwG0GMJQ6VJceralA1_89RvZIK9p-2ysZZjiXic_Qm3w1JyJoUNpzS_I' 
      }
    ],
    sizes: [8, 9, 10, 11],
    limitedDrop: true,
    sizesLeft: 12
  },
  {
    id: 'marathon-pro-z',
    name: 'Marathon Pro Z',
    brand: 'SWIFT ATHLETICS',
    category: 'Running',
    price: 210.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWWxkGP4Ff-c0jOu0A-NZFT2yNajhwYV55iKeEDMFlnuF9TK1Gbx70nko0vrNMwycXUxREcOocvG8jyxMFAFXtEsGsYas4naiSh6Fej1WaZEqgvTgPaUQUyLVLDf6zEzbGaTgSoo0usGZdiVyyjbh3f3weXzYDAA7_ImrkQfZT9Im9leFdEstIcyVqyoKHxXHw9DCKfqnCIAf2iTRCzn3a6GK23agwe6mj6vs6zJNlIK1VVVZvQ-xM9a1XxrL4oKUupjDuIlsbM-w',
    description: 'Striking crimson-red runner with fine performance threads and architectural cushioning for high limits.',
    rating: 4.7,
    reviewsCount: 142,
    colors: [
      { 
        name: 'Crimson Red', 
        hex: '#E11D48', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWWxkGP4Ff-c0jOu0A-NZFT2yNajhwYV55iKeEDMFlnuF9TK1Gbx70nko0vrNMwycXUxREcOocvG8jyxMFAFXtEsGsYas4naiSh6Fej1WaZEqgvTgPaUQUyLVLDf6zEzbGaTgSoo0usGZdiVyyjbh3f3weXzYDAA7_ImrkQfZT9Im9leFdEstIcyVqyoKHxXHw9DCKfqnCIAf2iTRCzn3a6GK23agwe6mj6vs6zJNlIK1VVVZvQ-xM9a1XxrL4oKUupjDuIlsbM-w' 
      },
      { 
        name: 'Abyss Black', 
        hex: '#000000', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcPR1PlXt9iu9hTtMoEo3lEZsZUWrZcMN71jHQ9U77VC2vv0cWDkoBRUaqsKZpzIDSGcBJ6aPLfxLthrI740L3SXBjtKAEqoTnaIhHpz-lu7aNRuUdGsPbUL3N3MQipHrPfuC38GSlkoojKwVt5gbK_P2cuBB736yhjXFLc6w4WvNsi03Oi1oK4B7867qT031tvzEDhRtR-vYDON82NGoWi_FeuKMEKhXjfdvZLvjtYnkD4XvM6YUpVmbuJscqCHf1aq9ka2cIGvY' 
      },
      { 
        name: 'Pure White', 
        hex: '#FAFAFA', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrJqddqsfMVGgwbAob8Z1iFtCImzyus2Mf0u5YuIap41m4Ux_KBBGIYHZXZOPPCPXW-6yKRrnzYdx4ckpUC45ja9oLras32b8K0H56DUn4UN5Wg9QEpuEYacOYEn6UsPGU-BZV-n2fDuf-LJPgC7Dr0P7DYgM9zB92uPXiVUY9NpL2oOchDl3CIru0URb2dbbKzrhuGvuMcQ7QaPxMg6KrewgLxPknw6k5xzLkoEZ4yajEcJ__y65HCQcBK5ksjo5RgcRckCv_hjA' 
      }
    ],
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: 'simple-comfort-chappal',
    name: 'Classic Leather Comfort Chappal',
    brand: 'YOUSAFZAI LUXURYWEAR',
    category: 'Simple Chappal',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80',
    description: 'Beautifully crafted with natural tan leather and soft cushioned footbeds. Perfect for daily wear, pairing elegant South Asian minimalist fashion with supreme comfort.',
    rating: 4.9,
    reviewsCount: 194,
    colors: [
      { 
        name: 'Tan Brown Leather', 
        hex: '#B45309', 
        image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80' 
      },
      { 
        name: 'Deep Midnight Black', 
        hex: '#111827', 
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80' 
      }
    ],
    sizes: [7, 8, 9, 10, 11, 12],
    responseFeature: 'Premium soft leather strap and non-slip rubber outsoles.',
    breatheFeature: 'Open air conceptual slide design for ultimate breathability.',
    details: [
      'Handcrafted premium grain leather straps',
      'Soft orthopedic cushioned memory foam footbed',
      'Elegant, light brown durable natural rubber sole',
      'Perfect styling for casual daily indoor and outdoor comfort'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'aeromax-v1',
    name: 'AeroMax V1 Performance',
    brand: 'AEROMAX',
    category: 'Running',
    price: 180.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtNxaARwL7Uow_0gJWBH9-GZ0jnGP-oskwTVLdiVWiOUTguci93S9_SAMiPLBPhll5TH3JuHewGI9ESQxK7BTzurV0-Hc-8xt3mFl5hL_zLnKG50Sb4QiHEaqOMgbPwC2pIsjqYGMsrkaa73rlPo271R710IEGPoOQ9qdmLCsClWU8paSCgRZrV3TT8g8SK63Zq81U7kI5ZQXEYFvDWEzeaNXNbEZocDMtuYCccczT3A4-R4I_coV_myZN7uhheOAjoaNzucQC7sc',
    description: 'Electric blue athletic runners highlighting aerodynamic weave structures and lightweight responsiveness.',
    rating: 4.5,
    reviewsCount: 52,
    colors: [
      { 
        name: 'Electric Blue Mesh', 
        hex: '#2563EB', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtNxaARwL7Uow_0gJWBH9-GZ0jnGP-oskwTVLdiVWiOUTguci93S9_SAMiPLBPhll5TH3JuHewGI9ESQxK7BTzurV0-Hc-8xt3mFl5hL_zLnKG50Sb4QiHEaqOMgbPwC2pIsjqYGMsrkaa73rlPo271R710IEGPoOQ9qdmLCsClWU8paSCgRZrV3TT8g8SK63Zq81U7kI5ZQXEYFvDWEzeaNXNbEZocDMtuYCccczT3A4-R4I_coV_myZN7uhheOAjoaNzucQC7sc' 
      }
    ],
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: 'lunar-step-lite',
    name: 'Lunar Step Lite',
    brand: 'LUNAR',
    category: 'Lifestyle',
    price: 210.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkhtU2CXs3WCOXLqOe_zQHbo8Wy2lqUzwcVpJa-ScH5onzRYHSnRxA5cCqMCyJdpKeJeVLMaz_xELxLglAB3tDTCEljWrupFaqXDBx002GRf_01UwkWGkVDh0ZK7F1t2Sp7WGXy8m85bJkEgldnBgQNzLAhasdugTe88fMwNr6WWHpXuFAnLSmBBOImkwbwLIIv9l00s8ZMGhayfIdGAaGrNvdplZxrbEjBpy7_tpNcfeLyit_PRYjJiUkUafJ1RL6jN6UtDS7VSE',
    description: 'Refined off-white and charcoal grey lifestyle trainer positioned on dynamic clean profiles.',
    rating: 4.6,
    reviewsCount: 88,
    colors: [
      { 
        name: 'Lunar Grey', 
        hex: '#9CA3AF', 
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkhtU2CXs3WCOXLqOe_zQHbo8Wy2lqUzwcVpJa-ScH5onzRYHSnRxA5cCqMCyJdpKeJeVLMaz_xELxLglAB3tDTCEljWrupFaqXDBx002GRf_01UwkWGkVDh0ZK7F1t2Sp7WGXy8m85bJkEgldnBgQNzLAhasdugTe88fMwNr6WWHpXuFAnLSmBBOImkwbwLIIv9l00s8ZMGhayfIdGAaGrNvdplZxrbEjBpy7_tpNcfeLyit_PRYjJiUkUafJ1RL6jN6UtDS7VSE' 
      }
    ],
    sizes: [7, 8, 9, 10, 11, 12]
  }
];

export const INITIAL_USER: User = {
  name: 'Yousafzai Store',
  joinedDate: 'Jan 2024',
  avatar: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&h=150&q=80',
  points: 1250
};

// Ready-made orders to showcase on the user profile or order tracker
export const ACTIVE_ORDERS: Order[] = [
  {
    id: 'ord-89021',
    orderNumber: 'Order #SP-89021',
    date: '2026-06-13',
    total: 195.00,
    status: 'Shipped',
    arrivalEst: 'Arriving Tomorrow',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdWwGwxf9JfMWAF2D-mVgzA1U7C5cE465ztVKfF2bVawl1nHML3X53GFBWJ6OIc-8qDjRz15-j4Ma0USheIy1AsJNfAu2RTc8_jZjEdJzM8Q9SoQNZLjhn7BvwKra2sqjKuV0Hm-XcLyju7uZjsQGtCbt3GAFaHexlaIPqI95_IeiV8gncZys4Oht2FgYDmBtBB2sHiPEUX59wosT9znAptFZXkMgP2Dt0frFz2ShYi5TAliQeWPmLzlRBmBBsqh9pMD6Wz3-aR2Y',
    items: [
      {
        id: 'volt-runner-item',
        product: {
          id: 'volt-runner',
          name: 'Volt Runner Elite X',
          brand: 'Volt',
          category: 'Running',
          price: 195.00,
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdWwGwxf9JfMWAF2D-mVgzA1U7C5cE465ztVKfF2bVawl1nHML3X53GFBWJ6OIc-8qDjRz15-j4Ma0USheIy1AsJNfAu2RTc8_jZjEdJzM8Q9SoQNZLjhn7BvwKra2sqjKuV0Hm-XcLyju7uZjsQGtCbt3GAFaHexlaIPqI95_IeiV8gncZys4Oht2FgYDmBtBB2sHiPEUX59wosT9znAptFZXkMgP2Dt0frFz2ShYi5TAliQeWPmLzlRBmBBsqh9pMD6Wz3-aR2Y',
          description: 'Vibrant neon green athletic performance core.',
          rating: 4.8,
          reviewsCount: 44,
          colors: [{ name: 'Lime Volt', hex: '#A3E635', image: '' }],
          sizes: [8, 9, 10, 11]
        },
        selectedColor: { name: 'Lime Volt', hex: '#A3E635', image: '' },
        selectedSize: 9,
        quantity: 1
      }
    ]
  }
];

export const HISTORIC_ORDERS: Order[] = [
  {
    id: 'ord-historical-1',
    orderNumber: 'Order #SP-87002',
    date: 'Feb 12, 2024',
    total: 180.00,
    status: 'Delivered',
    arrivalEst: 'Delivered Feb 12, 2024',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiZuGOyf-koezCiEakhZVBX7mp885GMVbkHnNOuuZVpu4QYoh6wMeuQm4kzRfYWFG6lEVNVo4jFfIq1W9g7ZD0HjFkXqZ6CPO-Er5HX9XRBqEpNJSyBR8M8IcaWPii0Fe5yw4JGkRReENY4-VbDWj8wsVah5h3cUbebzJ3hUIaBdxRns6y-Q77He4Wmq5RShRhd0HLoCsPYffrD7pyF7Kz7cheBRhkhfX5ZWbnNgvUPvXvSO_mVJi7QiQgBP1W5Fg8TYboJffAExw',
    items: []
  },
  {
    id: 'ord-historical-2',
    orderNumber: 'Order #SP-85121',
    date: 'Dec 28, 2023',
    total: 245.00,
    status: 'Delivered',
    arrivalEst: 'Delivered Dec 28, 2023',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRHD4e9Pg51DMeVhNDgqS995lFv9GGgFfeQsaHDZoIqKOSi1aQqxXwpV9vyy3acV6kVI0xSk7539E11F4JzTjB2x2YSI9rAnTatNHM63XgrctREjMTe6tQDcj5GKdC4n6vXzMN9u9neRsVXhEeikaZ1q_5fCRk-XN_gLS8xAWULxlXCp4F_ekcj9OzHf57hQLncrL52reoMxfVSC1uaT3PUGKcxsY19zEp-zLzlVi3wTePCtZOei4Ee8hic6u8ayJ18yZFCapfdfs',
    items: []
  },
  {
    id: 'ord-historical-3',
    orderNumber: 'Order #SP-81050',
    date: 'Nov 15, 2023',
    total: 210.00,
    status: 'Delivered',
    arrivalEst: 'Delivered Nov 15, 2023',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcPR1PlXt9iu9hTtMoEo3lEZsZUWrZcMN71jHQ9U77VC2vv0cWDkoBRUaqsKZpzIDSGcBJ6aPLfxLthrI740L3SXBjtKAEqoTnaIhHpz-lu7aNRuUdGsPbUL3N3MQipHrPfuC38GSlkoojKwVt5gbK_P2cuBB736yhjXFLc6w4WvNsi03Oi1oK4B7867qT031tvzEDhRtR-vYDON82NGoWi_FeuKMEKhXjfdvZLvjtYnkD4XvM6YUpVmbuJscqCHf1aq9ka2cIGvY',
    items: []
  }
];
