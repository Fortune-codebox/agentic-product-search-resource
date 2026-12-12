import { Store, Product } from '../models/index.js';

const stores = [
  {
    slug: 'nike-hub', name: 'Nike Hub',
    description: 'Sportswear and outdoor gear',
    address: '123 Main St, Lagos',
    latitude: 6.5244, longitude: 3.3792
  },
  {
    slug: 'rei-outdoors', name: 'REI Outdoors',
    description: 'Outdoor equipment and camping gear',
    address: '456 Trail Rd, Lagos',
    latitude: 6.4500, longitude: 3.4000
  }
];

const productsByStore = {
  'nike-hub': [
    { name: 'Waterproof Trail Jacket', category: 'outdoor',
      tags: ['waterproof', 'jacket', 'hiking', 'rain'], price: 89.99 },
    { name: 'Trail Running Shoes', category: 'outdoor',
      tags: ['running', 'trail', 'shoes'], price: 120.00 },
    { name: 'Compression Shorts', category: 'apparel',
      tags: ['shorts', 'training'], price: 35.00 }
  ],
  'rei-outdoors': [
    { name: 'Waterproof Hiking Backpack', category: 'outdoor',
      tags: ['waterproof', 'backpack', 'hiking', 'rain'], price: 95.00 },
    { name: 'Camping Tent 2P', category: 'camping',
      tags: ['tent', 'camping', 'outdoor'], price: 150.00 },
    { name: 'Rain Poncho', category: 'outdoor',
      tags: ['rain', 'poncho', 'waterproof'], price: 15.00 }
  ]
};

export async function up() {
  for (const s of stores) {
    const [store] = await Store.findOrCreate({ where: { slug: s.slug }, defaults: s });
    const count = await Product.count({ where: { storeId: store.id } });
    if (count > 0) continue;

    await Product.bulkCreate(
      productsByStore[s.slug].map(p => ({ ...p, storeId: store.id, currency: 'USD', inStock: true }))
    );
  }
}

export async function down() {
  await Product.destroy({ where: {} });
  await Store.destroy({ where: {} });
}