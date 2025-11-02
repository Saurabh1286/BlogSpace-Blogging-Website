import mongoose from 'mongoose';

const AuthorSchema = new mongoose.Schema({
  id: { type: String, required: true },
  username: { type: String, required: true , unique: true},
  pwdHash: {type: String, required: true},
  pen_name: {type: String, required: true},
  avatar: { type: String },
  bio: { type: String, default: "Hi!"},
  posts: {type: Number, default: 0},
  followerCount: {type: Number, default: 0},
});

const PostSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  coverImage: { type: String },
  _authorID: { type: String, required: true },
  publishedAt: { type: Date, default: Date.now },
  upvotes: { type: Number, default: 0 },
  upvoted: [{ type: mongoose.Schema.Types.ObjectId, ref: "Author"}],
  comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
  avatar: {type: String, default: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'},
});

export const Post = mongoose.model('Post', PostSchema);
export const Author = mongoose.model('Author', AuthorSchema);

