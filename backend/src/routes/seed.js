const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

router.post('/', async (req, res) => {
  try {
    const products = [
      { id: '1', title: 'T-Shirt 1', description: 'Comfortable cotton t-shirt', price: 750, images: '/img/products/n1.jpg', stock: 10, category: 'home' },
      { id: '2', title: 'T-Shirt 2', description: 'Classic fit tee', price: 750, images: '/img/products/t2.png', stock: 10, category: 'home' },
      { id: '3', title: 'T-Shirt 3', description: 'Breathable fabric', price: 750, images: '/img/products/t3.png', stock: 10, category: 'home' },
      { id: '4', title: 'T-Shirt 4', description: 'Modern cut', price: 750, images: '/img/products/t5.png', stock: 10, category: 'home' },
      { id: 'w100', title: 'Women T-Shirt 1', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'w101', title: 'Women T-Shirt 2', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'w102', title: 'Women T-Shirt 3', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'w103', title: 'Women T-Shirt 4', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'w104', title: 'Women T-Shirt 5', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'w105', title: 'Women T-Shirt 6', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'w106', title: 'Women T-Shirt 7', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'w107', title: 'Women T-Shirt 8', description: 'Women collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'women' },
      { id: 'm200', title: 'Men T-Shirt 1', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' },
      { id: 'm201', title: 'Men T-Shirt 2', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' },
      { id: 'm202', title: 'Men T-Shirt 3', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' },
      { id: 'm203', title: 'Men T-Shirt 4', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' },
      { id: 'm204', title: 'Men T-Shirt 5', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' },
      { id: 'm205', title: 'Men T-Shirt 6', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' },
      { id: 'm206', title: 'Men T-Shirt 7', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' },
      { id: 'm207', title: 'Men T-Shirt 8', description: 'Men collection item', price: 750, images: '/img/products/f1.jpg', stock: 8, category: 'men' }
    ];

    const { data, error } = await supabase.from('products').insert(products);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'Products seeded successfully', data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
