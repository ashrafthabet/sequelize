import { Router } from 'express';
import * as userService from './user.service.js';

const userRouter = Router();

userRouter.post('/users/signup', userService.signup);
userRouter.put('/users/:id', userService.upsertUser);
userRouter.get('/users/by-email', userService.getUserByEmail);
userRouter.get('/user/:id', userService.getUserById);
// Also support the plural spelling for consistency with the other user APIs.
userRouter.get('/users/:id', userService.getUserById);

export default userRouter;
