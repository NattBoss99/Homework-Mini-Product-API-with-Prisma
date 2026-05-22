import prisma from "../lib/prisma.js";

export async function findAllUsers() {
    const users = await prisma.user.findMany()
    return users
}

export async function findUserById(id) {
    const user = await prisma.user.findUnique({
        where: { id },
    })
    return user
}

export async function createUser(email, name) {
    const newUser = await prisma.user.create({
        data: {email, name}
    })
    return newUser
}

export async function replaceUser(id, email, name) {
    const updateUser = await prisma.user.update({
        where: {id},
        data: {email,name}
    })
    return updateUser
}

export async function partialUpdateUser(id, userData) {
    const updateUser = await prisma.user.update({
        where: {id},
        data: userData
    })
    return updateUser
}

export async function deleteUserById(id) {
    const deleteUser = await prisma.user.delete({
        where: {id}
    })
    return deleteUser
}