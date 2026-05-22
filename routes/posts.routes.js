import express from 'express';
import { getPostById, getPosts } from '../controllers/posts.controllers.js';

const router = express.Router();


router.get("/", getPosts);
router.get("/:id", getPostById);


export default router;