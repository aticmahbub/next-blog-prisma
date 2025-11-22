import compression from 'compression';
import cors from 'cors';
import express, {
    type NextFunction,
    type Request,
    type Response,
    type Express,
} from 'express';
import {userRouter} from './modules/user/user.routes';
import {postRouter} from './modules/post/post.routes';

const app: Express = express();

// Middleware
app.use(cors()); // Enables Cross-Origin Resource Sharing
app.use(compression()); // Compresses response bodies for faster delivery
app.use(express.json()); // Parse incoming JSON requests

app.use(
    cors({
        origin: 'http://localhost:3000',
        credentials: true,
    }),
);

app.use('/api/v1/user', userRouter);
app.use('/api/v1/post', postRouter);

// Default route for testing
app.get('/', (_req: Request, res: Response) => {
    res.send('API is running...');
});

// 404 Handler
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({
        success: false,
        message: 'Route Not Found',
    });
});

export default app;
