import { matchedData } from 'express-validator';
import { Post } from '../models/post.models.js';
import { ApiError } from '../utils/api-error.js';
import { ApiResponse } from '../utils/api-response.js';
import { PostStatusEnum } from '../utils/constants.js';

const getPosts = async (req, res) => {
  const { hashtags } = matchedData(req, { locations: ['query'] });

  const filter = { status: PostStatusEnum.PUBLISHED };

  if (hashtags?.length) {
    filter.hashtags = { $in: hashtags }; // or $all
  }

  const posts = await Post.find(filter).sort({ createdAt: -1 });

  res.status(200).json(new ApiResponse(200, posts, 'Posts fetched successfully'));
};

const createPost = async (req, res) => {
  const { title, body, hashtags, status } = req.body;

  const post = await Post.create({ title, body, hashtags, status });

  res.status(201).json(new ApiResponse(201, post, 'Post created successfully'));
};

const publishPost = async (req, res) => {
  const { postId } = req.params;

  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  if (post.status === PostStatusEnum.PUBLISHED) {
    return res.status(200).json(new ApiResponse(200, post, 'Post is already published'));
  }

  post.status = PostStatusEnum.PUBLISHED;
  await post.save();

  res.status(200).json(new ApiResponse(200, post, 'Post published successfully'));
};

const deletePost = async (req, res) => {
  const { postId } = req.params;

  const post = await Post.findByIdAndDelete(postId);

  if (!post) {
    throw new ApiError(404, 'Post not found');
  }

  res.status(200).json(new ApiResponse(200, post, 'Post deleted successfully'));
};

export { getPosts, createPost, publishPost, deletePost };
