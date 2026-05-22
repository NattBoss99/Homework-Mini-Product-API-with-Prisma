import express from 'express';
import { getProducts, postProducts, searchProducts, getProductsByCategory } from '../controllers/products.controllers.js';

const router = express.Router();


router.get("/", getProducts);
router.post("/", postProducts);
router.get("/search", searchProducts);
router.get("/by-category/:id", getProductsByCategory)


export default router;