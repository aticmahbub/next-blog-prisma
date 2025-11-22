import express, {Router} from 'express';
import {UserController} from './user.controller';

const router = express.Router();

router.post('/', UserController.createUser);
router.get('/', UserController.getUsers);
router.get('/:id', UserController.getUserById);

export const userRouter: Router = router;
