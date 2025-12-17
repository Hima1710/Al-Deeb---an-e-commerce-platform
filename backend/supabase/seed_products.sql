-- Seed products for shop (run in Supabase SQL editor)
insert into products (id, title, description, price, images, stock, category) values
('1', 'T-Shirt 1', 'Comfortable cotton t-shirt', 750, '/img/products/n1.jpg', 10, 'home'),
('2', 'T-Shirt 2', 'Classic fit tee', 750, '/img/products/t2.png', 10, 'home'),
('3', 'T-Shirt 3', 'Breathable fabric', 750, '/img/products/t3.png', 10, 'home'),
('4', 'T-Shirt 4', 'Modern cut', 750, '/img/products/t5.png', 10, 'home');

-- women
insert into products (id, title, description, price, images, stock, category) values
('w100', 'Women T-Shirt 1', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women'),
('w101', 'Women T-Shirt 2', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women'),
('w102', 'Women T-Shirt 3', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women'),
('w103', 'Women T-Shirt 4', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women'),
('w104', 'Women T-Shirt 5', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women'),
('w105', 'Women T-Shirt 6', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women'),
('w106', 'Women T-Shirt 7', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women'),
('w107', 'Women T-Shirt 8', 'Women collection item', 750, '/img/products/f1.jpg', 8, 'women');

-- men
insert into products (id, title, description, price, images, stock, category) values
('m200', 'Men T-Shirt 1', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men'),
('m201', 'Men T-Shirt 2', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men'),
('m202', 'Men T-Shirt 3', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men'),
('m203', 'Men T-Shirt 4', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men'),
('m204', 'Men T-Shirt 5', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men'),
('m205', 'Men T-Shirt 6', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men'),
('m206', 'Men T-Shirt 7', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men'),
('m207', 'Men T-Shirt 8', 'Men collection item', 750, '/img/products/f1.jpg', 8, 'men');
