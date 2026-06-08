const express = require("express");
const router = express.Router();

// Import Controllers
const { 
    getProducts, 
    getProduct, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} = require("../controllers/product.controller");


// CRUD Routes
router.get('/', getProducts);           // Get All Products
router.get("/:id", getProduct);         // Get One Product

router.post("/", createProduct);        // Create Product

router.put("/:id", updateProduct);      // Update Product
router.delete("/:id", deleteProduct);   // Delete Product

module.exports = router;