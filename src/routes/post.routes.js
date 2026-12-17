import { Router } from 'express';
import { createPost, publishPost } from '../controllers/post.controllers.js';
import { createPostValidator } from '../validators/post.validators.js';
import { validate } from '../middlewares/validator.middleware.js';

const router = Router();

router.route('/').post(createPostValidator(), validate, createPost);

router.route('/:postId/publish').patch(publishPost);

export default router;
