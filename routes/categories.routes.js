import express from 'express'
import { getCategories, postCategories } from '../controllers/categories.controllers.js';

const router = express.Router();


router.get("/", getCategories);
router.post("/", postCategories);



export default router;