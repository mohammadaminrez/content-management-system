import { body, param, query } from 'express-validator';
import { AvailablePostStatuses, PostLimits } from '../utils/constants.js';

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
    .withMessage('Title cannot be empty')
    .bail()
    .isLength({ min: PostLimits.TITLE_MIN, max: PostLimits.TITLE_MAX })
    .withMessage(
      `Title must be between ${PostLimits.TITLE_MIN} and ${PostLimits.TITLE_MAX} characters`,
    ),

  body('body')
    .exists()
    .withMessage('Body is required')
    .bail()
    .isString()
    .withMessage('Body must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Body cannot be empty')
    .bail()
    .isLength({ min: PostLimits.BODY_MIN, max: PostLimits.BODY_MAX })
    .withMessage(
      `Body must be between ${PostLimits.BODY_MIN} and ${PostLimits.BODY_MAX} characters`,
    ),

  body('hashtags')
    .optional()
    .isArray({ max: PostLimits.HASHTAGS_MAX })
    .withMessage(`Hashtags must be an array of at most ${PostLimits.HASHTAGS_MAX} strings`),

  body('hashtags.*')
    .isString()
    .withMessage('Each hashtag must be a string')
    .bail()
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage('Hashtags cannot be empty')
    .bail()
    .isLength({ min: PostLimits.HASHTAG_MIN, max: PostLimits.HASHTAG_MAX })
    .withMessage(
      `Each hashtag must be between ${PostLimits.HASHTAG_MIN} and ${PostLimits.HASHTAG_MAX} characters`,
    ),

  body('status')
    .optional()
    .isIn(AvailablePostStatuses)
    .withMessage(`Status must be one of: ${AvailablePostStatuses.join(', ')}`),
];

const getPostsValidator = () => [
  query('hashtags')
    .optional()
    .toArray()
    .isArray({ max: PostLimits.HASHTAGS_MAX })
    .withMessage(`You can filter by at most ${PostLimits.HASHTAGS_MAX} hashtags`)
    .bail()
    .custom((hashtags) => hashtags.every((hashtag) => typeof hashtag === 'string'))
    .withMessage('Each hashtag must be a string')
    .bail()
    .trim()
    .customSanitizer((hashtags) => hashtags.map((hashtag) => hashtag.toLowerCase()))
    .notEmpty()
    .withMessage('Hashtags cannot be empty')
    .bail()
    .isLength({ min: PostLimits.HASHTAG_MIN, max: PostLimits.HASHTAG_MAX })
    .withMessage(
      `Each hashtag must be between ${PostLimits.HASHTAG_MIN} and ${PostLimits.HASHTAG_MAX} characters`,
    ),
];

const postIdValidator = () => [param('postId').isMongoId().withMessage('Invalid post id')];

export { createPostValidator, getPostsValidator, postIdValidator };
