import { Router } from 'express';
import * as postService from './post.service.js';

const postRouter = Router();

postRouter.post('/posts', postService.createPost);
postRouter.delete('/posts/:postId', postService.deletePost);
postRouter.get('/posts/details', postService.getPostDetails);
postRouter.get('/posts/comment-count', postService.getPostCommentCount);

export default postRouter;
