import { createUser, deleteUserById, findAllUsers, findUserById, partialUpdateUser, replaceUser } from '../services/users.service.js';

export async function getUsers(req, res){
    const users = await findAllUsers();

    res.json(users)
}

export async function getUserById(req, res) {
    const id = +req.params.id
    const user = await findUserById(id)

    res.json(user);
}

export async function postUser(req, res){
    const {email, name} = req.body
    const newUser = await createUser(email, name)
    res.status(201).json({
        message: "user Added",
        newUser
    })
}

export async function putUser(req, res) {
    const id = Number(req.params.id)
    const { email, name } = req.body
    const updateUser = await replaceUser(id, email, name)
    res.json({
        message: "User update",
        updateUser
    })
}

export async function patchUser(req, res) {
    const id = Number(req.params.id)
    const updateUser = await partialUpdateUser(id, req.body);
    res.json({
        message: "User update",
        updateUser
    })
}

export async function deleteUser(req, res) {
    const id = Number(req.params.id)
    const deleteUser1 = await deleteUserById(id);
    res.json({
        message: "User delete",
        deleteUser1
    })
}