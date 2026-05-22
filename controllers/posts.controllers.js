import prisma from "../lib/prisma.js";

export async function getPosts(req, res){
    const posts = await prisma.post.findMany();

    res.json(posts)
}

export async function getPostById(req, res) {
    const id = +req.params.id
    const post = await prisma.post.findUnique({
        where: { id },
    })

    res.json(post);
}





