import type {Post, Prisma} from '../../generated/prisma/client';
import {prisma} from '../../lib/prisma';

const createPost = async (payload: Prisma.PostCreateInput): Promise<Post> => {
    const post = await prisma.post.create({
        data: payload,
        include: {author: {select: {name: true, id: true}}},
    });
    console.log(post);
    return post;
};
const getAllPosts = async ({
    page,
    limit,
    search,
}: {
    page: number;
    limit: number;
    search: string;
}) => {
    const skip = (page - 1) * limit;

    const post = await prisma.post.findMany({
        skip,
        take: limit,
        where: {
            OR: [
                {title: {contains: search, mode: 'insensitive'}},
                {content: {contains: search, mode: 'insensitive'}},
            ],
        },
    });
    console.log(post);
    return post;
};
const getPostById = async (id: number) => {
    const post = await prisma.post.findUnique({where: {id}});
    console.log(post);
    return post;
};

export const PostService = {createPost, getAllPosts, getPostById};
