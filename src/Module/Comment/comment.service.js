import { Op } from 'sequelize';
import { Comment, User, Post } from '../../DB/Models/associations.js';

// C1. Create a bulk of Comments.
// POST /comments
// The PDF uses a body shaped as { comments: [...] }.
export async function createComments(req, res) {
  const { comments } = req.body;
  if (!Array.isArray(comments) || !comments.length) {
    return res.status(400).json({ message: 'A non-empty comments array is required.' });
  }

  await Comment.bulkCreate(comments, {
    fields: ['content', 'postId', 'userId'],
    validate: true,
  });
  return res.status(201).json({ message: 'comments created.' });
}

// C2. Update the content of a specific comment by ID. Ensure that only
// the comment owner can perform this action. The userId is given in the body.
// PATCH /comments/:commentId
export async function updateComment(req, res) {
  const { userId, content } = req.body;
  const comment = await Comment.findByPk(req.params.commentId);

  if (!comment) return res.status(404).json({ message: 'comment not found.' });
  if (comment.userId !== Number(userId)) {
    return res.status(403).json({ message: 'You are not authorized to update this comment.' });
  }
  if (typeof content !== 'string') {
    return res.status(400).json({ message: 'Comment content is required.' });
  }

  comment.content = content;
  await comment.save();
  return res.json({ message: 'Comment updated.' });
}

// C3. Find a comment for a specific post, user and content. If the comment
// exists, return it; otherwise create a new comment with the given details.
// POST /comments/find-or-create
export async function findOrCreateComment(req, res) {
  const { postId, userId, content } = req.body;
  if (postId == null || userId == null || typeof content !== 'string') {
    return res.status(400).json({ message: 'postId, userId and content are required.' });
  }

  const [comment, created] = await Comment.findOrCreate({
    where: { postId, userId, content },
  });

  return res.status(created ? 201 : 200).json({ comment, created });
}

// C4. Retrieve all comments containing a specific word in their content
// and return the number of comments matched (use find and count).
// GET /comments/search?word=the
export async function searchComments(req, res) {
  const { word } = req.query;
  if (typeof word !== 'string' || !word.trim()) {
    return res.status(400).json({ message: 'Search word is required.' });
  }

  const { count, rows } = await Comment.findAndCountAll({
    where: { content: { [Op.substring]: word } },
    order: [['id', 'ASC']],
  });

  if (!count) return res.status(404).json({ message: 'no comments found.' });
  return res.json({ count, comments: rows });
}

// C5. Retrieve the 3 most recent comments for a specific post,
// ordered by creation date.
// GET /comments/newest/:postId
export async function getNewestComments(req, res) {
  const comments = await Comment.findAll({
    where: { postId: req.params.postId },
    attributes: ['id', 'content', 'createdAt'],
    order: [['createdAt', 'DESC'], ['id', 'DESC']],
    limit: 3,
  });

  return res.json(comments);
}

// C6. Get a specific comment by PK with user and post information.
// GET /comments/details/:id
export async function getCommentDetails(req, res) {
  const comment = await Comment.findByPk(req.params.id, {
    attributes: ['id', 'content'],
    include: [
      { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      { model: Post, as: 'post', attributes: ['id', 'title', 'content'] },
    ],
  });

  if (!comment) return res.status(404).json({ message: 'no comment found' });
  return res.json(comment);
}
