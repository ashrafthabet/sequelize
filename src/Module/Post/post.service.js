import { fn, col } from 'sequelize';
import { Post, User, Comment } from '../../DB/Models/associations.js';

// B1. Create a new Post (using new instance and save).
// Get the post data from the body.
// POST /posts
export async function createPost(req, res) {
  const { title, content, userId } = req.body;
  const post = new Post({ title, content, userId });
  await post.save();
  return res.status(201).json({ message: 'Post created successfully.' });
}

// B2. Delete a post by its ID. Ensure that only the owner of the post can
// perform this action.
// DELETE /posts/:postId
export async function deletePost(req, res) {
  const post = await Post.findByPk(req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found.' });

  // Assignment simulation: userId is supplied in the request body.
  if (post.userId !== Number(req.body?.userId)) {
    return res.status(403).json({ message: 'You are not authorized to delete this post.' });
  }

  await post.destroy(); // Soft delete because paranoid is enabled.
  return res.json({ message: 'Post deleted.' });
}

// B3. Retrieve all posts including the user who created each post and its
// comments: post (id, title), user (id, name), comments (id, content).
// GET /posts/details
export async function getPostDetails(req, res) {
  const posts = await Post.findAll({
    attributes: ['id', 'title'],
    include: [
      { model: User, as: 'user', attributes: ['id', 'name'] },
      { model: Comment, as: 'comments', attributes: ['id', 'content'] },
    ],
    order: [['id', 'ASC']],
  });

  return res.json(posts);
}

// B4. Retrieve all posts and count the number of comments associated
// with each post.
// GET /posts/comment-count
export async function getPostCommentCount(req, res) {
  const posts = await Post.findAll({
    attributes: [
      'id',
      'title',
      [fn('COUNT', col('comments.id')), 'commentCount'],
    ],
    include: [{ model: Comment, as: 'comments', attributes: [], required: false }],
    group: ['Post.id', 'Post.title'],
    order: [['id', 'ASC']],
    raw: true,
  });

  return res.json(posts.map(post => ({
    ...post,
    commentCount: Number(post.commentCount),
  })));
}
