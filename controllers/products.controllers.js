import { findProductsByCategory } from "../services/products.service.js";
import { createProducts, findAllProducts, searchProductsByName } from "../services/products.service.js";


export async function getProducts(req, res) {
    const products = await findAllProducts();

    res.json(products)
}

export async function postProducts(req, res) {
    const data = req.body
    const product = await createProducts(data);

    res.json(product)

}

export async function searchProducts(req, res) {
    const q = req.query.q
    const products = await searchProductsByName(q);

    res.json(products)
}

export async function getProductsByCategory(req, res) {
    const id = +req.params.id
    const products = await findProductsByCategory(id)

    res.json(products);
}