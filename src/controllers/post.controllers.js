import { Post } from '../models/post.models.js';
import { ApiResponse } from '../utils/api-response.js';

const createPost = async (req, res) => {

  const { title, body, hashtags, status } = req.body;

  const post = await Post.create({ title, body, hashtags, status });

  res.status(201).json(new ApiResponse(201, post, 'Post created successfully'));
};

export { createPost };
