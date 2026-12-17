import { Router } from 'express';
import { getPosts, createPost, publishPost, deletePost } from '../controllers/post.controllers.js';
import {
  createPostValidator,
  getPostsValidator,
  postIdValidator,
} from '../validators/post.validators.js';
import { validate } from '../middlewares/validator.middleware.js';

const router = Router();

router
  .route('/')
  .get(getPostsValidator(), validate, getPosts)
  .post(createPostValidator(), validate, createPost);

router.route('/:postId').delete(postIdValidator(), validate, deletePost);

router.route('/:postId/publish').patch(postIdValidator(), validate, publishPost);

export default router;
