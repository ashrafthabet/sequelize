import express from 'express';
import { connectDB } from './DB/connection.js';
import userRouter from './Module/User/user.controller.js';
import postRouter from './Module/Post/post.controller.js';
import commentRouter from './Module/Comment/comment.controller.js';
import { globalErrMiddleware } from './Middleware/error.middleware.js';

// Part 2: Apply the folder structure discussed in the lecture.
async function bootstrap() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  await connectDB();
  app.use(express.json());

  app.use(userRouter);
  app.use(postRouter);
  app.use(commentRouter);

  app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
  app.use(globalErrMiddleware);

  app.listen(port, () => console.log('Server listening on port ' + port));
}

bootstrap().catch(error => {
  console.error('Failed to start the application:', error.message);
  process.exit(1);
});
