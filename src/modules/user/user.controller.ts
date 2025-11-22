import type {Request, Response} from 'express';
import {UserService} from './user.service';

const createUser = async (req: Request, res: Response) => {
    try {
        const result = await UserService.createUser(req.body);
        res.json(result);
    } catch (error) {
        console.log(error);
    }
};

const getUsers = async (req: Request, res: Response) => {
    try {
        const result = await UserService.getUsers();
        res.json(result);
    } catch (error) {
        console.log(error);
    }
};

const getUserById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const result = await UserService.getUserById(id);
        res.json(result);
    } catch (error) {
        console.log(error);
    }
};

export const UserController = {createUser, getUsers, getUserById};
