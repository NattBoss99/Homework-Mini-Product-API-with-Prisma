import prisma from "../lib/prisma.js";

export async function findAllProducts() {
    const products = await prisma.product.findMany()
    return products
}

export async function createProducts(data) {
    return await prisma.product.create({ data });
}

export async function searchProductsByName(q) {
    return await prisma.product.findMany({
        where: { name: { 
            contains: q
        } }
    })
}

export async function findProductsByCategory(categoryId) {

    return await prisma.product.findMany({
        where: {
            categoryId
        },
        include: {
            category: true
        }
    });

}