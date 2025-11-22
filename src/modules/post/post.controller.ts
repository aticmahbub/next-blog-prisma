import type {Request, Response} from 'express';
import {PostService} from './post.service';

const createPost = async (req: Request, res: Response) => {
    try {
        const result = await PostService.createPost(req.body);

        res.send(result);
        // console.log(req.body);
    } catch (error) {
        console.log(error);
    }
};

const getAllPosts = async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = (req.query.search as string) || '';
    const isFeatured = req.query.isFeatured
        ? req.query.isFeatured === 'true'
        : undefined;
    try {
        const posts = await PostService.getAllPosts({page, limit, search});

        res.send(posts);
        // console.log(req.body);
    } catch (error) {
        console.log(error);
    }
};
const getPostById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const post = await PostService.getPostById(id);

        res.send(post);
        // console.log(req.body);
    } catch (error) {
        console.log(error);
    }
};

export const PostController = {createPost, getAllPosts, getPostById};
