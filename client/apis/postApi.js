import {Post, Author} from '../schema/post.js'
import { Comment } from '../schema/comment.js';
import crypto from 'crypto'

const getAuthorById = async (id) => {
    return await Author.findOne({id: id});
}

const getAuthorByObjectId = async (_id) => {
    return await Author.findById(_id, "id username pen_name");
}
export const fetchAuthor = async (req, res) => {
  try{
    const { id } = req.params;
    console.log("Fetchin details for author: ", id);
    const author = await getAuthorById(id);
    if (!author) {
      return res.status(404).json({ msg: "Author not found" });
    }
    console.log("Author Found: ", author);
    return res.status(200).json({msg: "Author found", author: author});
  } catch (e){
    console.error(e);
    return res.status(500).json({msg: "Author not found: ", error: e.message});
  }
}

const getPostsByAuthorId = async (authorID) =>{
  return await Post.find({_authorID: authorID,});
}

export const fetchAuthorPosts = async (req, res) => {
  const {authorID} = req.params;
  try{
    if(!authorID){
      return res.status(404).json({message: "No authorId sent! Please send proper request."});
    }
    const posts = await getPostsByAuthorId(authorID);
    return res.status(200).json({message: "Posts found Succesfully", posts})
  }catch (err) {
    return res.status(402).json({message: "Error occured: ", err});
  } 
}

export const fetchPosts = async (req, res) => {
    try {
        console.log("Fetching all posts");
        const posts = await Post.find();

        const result = [];
        for(const post of posts){
            result.push(post)
        }
        console.log(result);
        console.log(posts);
        return res.status(200).json({ posts: result });
    } catch (error) {
        console.error("Error fetching posts:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const getPostById = async (id) => {
  return await Post.findOne({ id : id })
}

export const fetchPostbyId = async (req, res) => {
    try {
        const {id} = req.params;
        console.log("Fetching post: ", id);
        const posts = await getPostById(id);
        if(!posts){
          return res.status(404).json({message: "Post not found"});
        }
        console.log(posts);
        return res.status(200).json({message: "Post found", posts: posts });
    } catch (error) {
        console.error("Error fetching posts:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
export const createPost = async (req, res) => {
  try {
    const { title, content, coverImage, authorID } = req.body;
    console.log(title, content, coverImage, authorID);
    const newPost = await Post.create({
      id: crypto.randomUUID(),
      title,
      content,
      coverImage,
      _authorID: authorID,
    });
    return res.status(200).json({ msg: "Post added successfully", post: newPost });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Internal server error" });
  }
};

export const fetchComments = async (req, res) => {
  const {id} = req.params;
  console.log("Fetching comments for: ", id);
  if(!id){
    return res.status(400).json({message: "No post id found"});
  }
  try{
    const post = await getPostById(id);
    if(!post){
      return res.status(404).json({message: "Post not found"});
    }
    const comDetail = [];
    const commentIds = post.comments || []; 
    if (commentIds.length === 0) {
      return res.status(200).json({ message: "No comments yet", comDetail });
    }

    const comments = await Comment.find({ _id: { $in: commentIds } });
    for(const comment of comments){
      const user = await Author.findOne({_id : comment.commentorID});
      comDetail.push({
        comment: comment,
        user: user || null,
      })
    }
    console.log(comDetail);
    return res.status(200).json({ postId: id, comDetail});
  } catch (err){
    console.error("Error fetching comments:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
}

export const addComment = async (req, res) => {
  try {
    const { comment, commentorID, id } = req.body; // id = post id

    if (!comment || !commentorID || !id) {
      return res.status(400).json({ message: "Bad request" });
    }

    const user = await Author.findOne({ id: commentorID });
    const commentorId = user._id;

    const newCom = await Comment.create({
      comment,
      commentorID: commentorId,
    });

    const post_update = await Post.findOneAndUpdate(
      {id: id},
      { $push: { comments: newCom._id } },
      { new: true } // returns the updated document
    );

    if (!post_update) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(201).json({
      message: "Comment added",
      comment: newCom,
      post_update,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const toggleUpvote = async (req, res) => {
  const { postId, userId } = req.body;
  const post = await Post.findOne({ id: postId });
  const user = await Author.findOne({ id: userId });

  console.log(userId);

  const hasUpvoted = post.upvoted.includes(user._id);

  if (hasUpvoted) {
    post.upvoted.pull(user._id);
    post.upvotes = Math.max(0, post.upvotes - 1);
  } else {
    post.upvoted.push(user._id);
    post.upvotes += 1;
  }

  await post.save();
  res.status(200).json({ upvotes: post.upvotes, upvoted: !hasUpvoted });
};