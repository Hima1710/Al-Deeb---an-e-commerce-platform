// Shared product data used across the app
const PRODUCTS = {
  home: [
    { id: '1', title: 'T-Shirt 1', price: 750, img: '/img/products/n1.jpg', brand: 'adidas', desc: 'Comfortable cotton t-shirt' },
    { id: '2', title: 'T-Shirt 2', price: 750, img: '/img/products/t2.png', brand: 'adidas', desc: 'Classic fit tee' },
    { id: '3', title: 'T-Shirt 3', price: 750, img: '/img/products/t3.png', brand: 'adidas', desc: 'Breathable fabric' },
    { id: '4', title: 'T-Shirt 4', price: 750, img: '/img/products/t5.png', brand: 'adidas', desc: 'Modern cut' },
  ],
  women: Array.from({ length: 8 }, (_, i) => ({
    id: `w${100 + i}`,
    title: `Women T-Shirt ${i + 1}`,
    price: 750,
    img: '/img/products/f1.jpg',
    brand: 'adidas',
    desc: 'Women collection item'
  })),
  men: Array.from({ length: 8 }, (_, i) => ({
    id: `m${200 + i}`,
    title: `Men T-Shirt ${i + 1}`,
    price: 750,
    img: '/img/products/f1.jpg',
    brand: 'adidas',
    desc: 'Men collection item'
  })),
};

export default PRODUCTS;
