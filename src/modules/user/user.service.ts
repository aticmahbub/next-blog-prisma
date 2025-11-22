import type {Prisma, User} from '../../generated/prisma/client';
import {prisma} from '../../lib/prisma';

const createUser = async (payload: Prisma.UserCreateInput): Promise<User> => {
    console.log(payload);

    const createdUser = await prisma.user.create({data: payload});
    console.log('user payload', payload);
    return createdUser;
};

const getUsers = async () => {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            picture: true,
            posts: true,
        },
    });
    console.log('users', users);
    return users;
};

const getUserById = async (id: number) => {
    const user = await prisma.user.findUnique({where: {id}});
    return user;
};

export const UserService = {createUser, getUsers, getUserById};
