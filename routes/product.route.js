const express = require("express");
const Product = require("../models/product.model.js");
const router = express.Router();
const {getProducts,
       getProduct, 
       createProduct, 
       updateProduct, 
       deleteProduct, 
       getNameProduct, 
       getPrice 
    } = require('../controllers/product.controller.js');


router.get('/', getProducts);
router.get("/:id", getProduct);

router.post("/", createProduct);

// update a product
router.put("/:id", updateProduct);

// delete a product
router.delete("/:id", deleteProduct);

router.get("/name/:name", getNameProduct);

router.get("/price/:price", getPrice);




module.exports = router;