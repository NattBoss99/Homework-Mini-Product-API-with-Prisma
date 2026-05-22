import { createCategory, findAllCategories } from "../services/categories.service.js";

export async function getCategories(req, res) {
    const categories = await findAllCategories()

    res.json(categories);
}

export async function postCategories(req, res) {
    const category = await createCategory(req.body)

    res.json(category);
}
