import { body, param } from 'express-validator';
import { AvailablePostStatuses } from '../utils/constants.js';

const createPostValidator = () => [
  body('title')
    .exists()
    .withMessage('Title is required')
    .bail()
    .isString()
    .withMessage('Title must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty'),

  body('body')
    .exists()
    .withMessage('Body is required')
    .bail()
    .isString()
    .withMessage('Body must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Body cannot be empty'),

  body('hashtags').optional().isArray().withMessage('Hashtags must be an array of strings'),

  body('hashtags.*')
    .isString()
    .withMessage('Each hashtag must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Hashtags cannot be empty'),

  body('status')
    .optional()
    .isIn(AvailablePostStatuses)
    .withMessage(`Status must be one of: ${AvailablePostStatuses.join(', ')}`),
];

const postIdValidator = () => [param('postId').isMongoId().withMessage('Invalid post id')];

export { createPostValidator, postIdValidator };
