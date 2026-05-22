import express from 'express';
import { deleteUser, getUserById, getUsers, patchUser, postUser, putUser } from '../controllers/users.controllers.js';

const router = express.Router();


router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", postUser);
router.put("/:id", putUser);
router.patch("/:id", patchUser);
router.delete("/:id", deleteUser);


export default router;