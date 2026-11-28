const express = require('express');
const products = require('./products');
const { blockSpecialBrand } = require('./middleware');

const router = express.Router();

// GET /products
router.get('/products', (request, response) => {
   return response.json(products);
});

// GET /products/:brand
router.get('/products/:brand', blockSpecialBrand, (request, response) => {
   const { brand } = request.params;

   const filteredProducts = products.filter(
      product => product.brand === brand
   );

   response.json(filteredProducts);
});

// GET /productswitherror
router.get('/productswitherror', (request, response) => {
   let err = new Error("processing error");
   err.statusCode = 400;
   throw err;
});

// GET /products/id/:id
router.get('/products/id/:id', (request, response) => {
   const { id } = request.params;

   const product = products.find(
      product => product.id === Number(id)
   );

   if (!product) {
      return response.status(404).send('Product not found');
   }

   response.json(product);
});

module.exports = router;