import { Router } from 'express';
import * as commentService from './comment.service.js';

const commentRouter = Router();

commentRouter.post('/comments', commentService.createComments);
commentRouter.patch('/comments/:commentId', commentService.updateComment);
commentRouter.post('/comments/find-or-create', commentService.findOrCreateComment);
commentRouter.get('/comments/search', commentService.searchComments);
commentRouter.get('/comments/newest/:postId', commentService.getNewestComments);
commentRouter.get('/comments/details/:id', commentService.getCommentDetails);

export default commentRouter;
