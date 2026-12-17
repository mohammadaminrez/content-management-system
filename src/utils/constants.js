export const PostStatusEnum = Object.freeze({
  DRAFT: 'draft',
  PUBLISHED: 'published',
});

export const AvailablePostStatuses = Object.values(PostStatusEnum);

export const DEFAULT_POST_STATUS = PostStatusEnum.DRAFT;

export const DEFAULT_AUTHOR = 'Brian Fox';
