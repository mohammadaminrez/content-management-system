import { Router } from 'express';
import { createPost } from '../controllers/post.controllers.js';
import { createPostValidator } from '../validators/post.validators.js';
import { validate } from '../middlewares/validator.middleware.js';

const router = Router();

router.route('/').post(createPostValidator(), validate, createPost);

export default router;
