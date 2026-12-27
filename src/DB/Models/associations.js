import { User } from './user.model.js';
import { Post } from './post.model.js';
import { Comment } from './comment.model.js';

// Part 1 - Set up the required foreign keys and associations.
// A user has many posts; the userId foreign key is on Posts.
User.hasMany(Post, { foreignKey: 'userId', as: 'posts' });
Post.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// A user has many comments; the userId foreign key is on Comments.
User.hasMany(Comment, { foreignKey: 'userId', as: 'comments' });
Comment.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// A post has many comments; the postId foreign key is on Comments.
Post.hasMany(Comment, { foreignKey: 'postId', as: 'comments' });
Comment.belongsTo(Post, { foreignKey: 'postId', as: 'post' });

export { User, Post, Comment };
