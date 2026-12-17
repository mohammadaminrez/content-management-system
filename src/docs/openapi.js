import { AvailablePostStatuses, DEFAULT_POST_STATUS, PostLimits } from '../utils/constants.js';

// Wraps a data schema in the ApiResponse shape every success response uses.
const successResponse = (description, dataSchema) => ({
  description,
  content: {
    'application/json': {
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'integer' },
          data: dataSchema,
          message: { type: 'string' },
          success: { type: 'boolean', example: true },
        },
      },
    },
  },
});

const errorResponse = (description) => ({
  description,
  content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
});

const postIdParam = {
  name: 'postId',
  in: 'path',
  required: true,
  description: 'MongoDB id of the post',
  schema: { type: 'string', example: '665f1c2e8b3e4a0012345678' },
};

const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Content Management System API',
    version: '1.0.0',
    description: 'Backend API for a Blog and a Content Management System',
  },
  servers: [{ url: '/api/v1' }],
  tags: [{ name: 'Posts' }, { name: 'Health' }],
  paths: {
    '/posts': {
      get: {
        tags: ['Posts'],
        summary: 'List published posts',
        description: 'Newest first. Pass `hashtags` to only get posts with any of them.',
        parameters: [
          {
            name: 'hashtags',
            in: 'query',
            required: false,
            description: `Up to ${PostLimits.HASHTAGS_MAX} hashtags, e.g. ?hashtags=node&hashtags=express`,
            schema: { type: 'array', items: { type: 'string' } },
            style: 'form',
            explode: true,
          },
        ],
        responses: {
          200: successResponse('Posts fetched', {
            type: 'array',
            items: { $ref: '#/components/schemas/Post' },
          }),
          422: errorResponse('Invalid query'),
        },
      },
      post: {
        tags: ['Posts'],
        summary: 'Create a post',
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/CreatePost' } },
          },
        },
        responses: {
          201: successResponse('Post created', { $ref: '#/components/schemas/Post' }),
          400: errorResponse('Malformed JSON'),
          422: errorResponse('Invalid post data'),
        },
      },
    },
    '/posts/{postId}': {
      delete: {
        tags: ['Posts'],
        summary: 'Delete a post',
        parameters: [postIdParam],
        responses: {
          200: successResponse('Post deleted', { $ref: '#/components/schemas/Post' }),
          404: errorResponse('Post not found'),
          422: errorResponse('Invalid post id'),
        },
      },
    },
    '/posts/{postId}/publish': {
      patch: {
        tags: ['Posts'],
        summary: 'Publish a post',
        description: 'Returns 200 also when the post is already published.',
        parameters: [postIdParam],
        responses: {
          200: successResponse('Post published', { $ref: '#/components/schemas/Post' }),
          404: errorResponse('Post not found'),
          422: errorResponse('Invalid post id'),
        },
      },
    },
    '/healthcheck': {
      get: {
        tags: ['Health'],
        summary: 'Check the server and database',
        responses: {
          200: successResponse('Server is running', {
            type: 'object',
            properties: { status: { type: 'string', example: 'OK' } },
          }),
          503: errorResponse('Database is not connected'),
        },
      },
    },
  },
  components: {
    schemas: {
      CreatePost: {
        type: 'object',
        required: ['title', 'body'],
        properties: {
          title: {
            type: 'string',
            minLength: PostLimits.TITLE_MIN,
            maxLength: PostLimits.TITLE_MAX,
            example: 'Hello world',
          },
          body: {
            type: 'string',
            minLength: PostLimits.BODY_MIN,
            maxLength: PostLimits.BODY_MAX,
            example: 'My first post.',
          },
          hashtags: {
            type: 'array',
            maxItems: PostLimits.HASHTAGS_MAX,
            items: {
              type: 'string',
              minLength: PostLimits.HASHTAG_MIN,
              maxLength: PostLimits.HASHTAG_MAX,
            },
            example: ['node', 'express'],
          },
          status: { type: 'string', enum: AvailablePostStatuses, default: DEFAULT_POST_STATUS },
        },
      },
      Post: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          title: { type: 'string' },
          body: { type: 'string' },
          hashtags: { type: 'array', items: { type: 'string' } },
          status: { type: 'string', enum: AvailablePostStatuses },
          author: { type: 'string', example: 'Brian Fox' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Error: {
        type: 'object',
        properties: {
          statusCode: { type: 'integer' },
          data: { type: 'object', nullable: true, example: null },
          message: { type: 'string' },
          success: { type: 'boolean', example: false },
          errors: {
            type: 'array',
            items: { type: 'object', additionalProperties: { type: 'string' } },
            example: [{ title: 'Title is required' }],
          },
        },
      },
    },
  },
};

export { openApiSpec };
