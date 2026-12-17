import { Router } from 'express';
import { createPost, publishPost, deletePost } from '../controllers/post.controllers.js';
import { createPostValidator, postIdValidator } from '../validators/post.validators.js';
import { validate } from '../middlewares/validator.middleware.js';

const router = Router();

router.route('/').post(createPostValidator(), validate, createPost);

router.route('/:postId').delete(postIdValidator(), validate, deletePost);

router.route('/:postId/publish').patch(postIdValidator(), validate, publishPost);

export default router;
