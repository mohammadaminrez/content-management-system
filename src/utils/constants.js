export const PostStatusEnum = Object.freeze({
  DRAFT: 'draft',
  PUBLISHED: 'published',
});

export const AvailablePostStatuses = Object.values(PostStatusEnum);

export const DEFAULT_POST_STATUS = PostStatusEnum.DRAFT;

export const DEFAULT_AUTHOR = 'Brian Fox';

export const PostLimits = Object.freeze({
  TITLE_MIN: 1,
  TITLE_MAX: 150,
  BODY_MIN: 1,
  BODY_MAX: 10000,
  HASHTAGS_MAX: 10,
  HASHTAG_MIN: 1,
  HASHTAG_MAX: 30,
});
