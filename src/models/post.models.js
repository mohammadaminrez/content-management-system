import mongoose, { Schema } from 'mongoose';
import {
  AvailablePostStatuses,
  DEFAULT_AUTHOR,
  DEFAULT_POST_STATUS,
  PostLimits,
} from '../utils/constants.js';

const postSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: PostLimits.TITLE_MIN,
      maxlength: PostLimits.TITLE_MAX,
    },
    body: {
      type: String,
      required: true,
      trim: true,
      minlength: PostLimits.BODY_MIN,
      maxlength: PostLimits.BODY_MAX,
    },
    hashtags: {
      type: [
        {
          type: String,
          trim: true,
          lowercase: true,
          minlength: PostLimits.HASHTAG_MIN,
          maxlength: PostLimits.HASHTAG_MAX,
        },
      ],
      default: [],
      validate: {
        validator: (hashtags) => hashtags.length <= PostLimits.HASHTAGS_MAX,
        message: `A post can have at most ${PostLimits.HASHTAGS_MAX} hashtags`,
      },
    },
    status: {
      type: String,
      enum: AvailablePostStatuses,
      default: DEFAULT_POST_STATUS,
    },
    author: {
      type: String,
      default: DEFAULT_AUTHOR,
      immutable: true,
    },
  },
  { timestamps: true },
);

postSchema.index({ status: 1, hashtags: 1 });

const Post = mongoose.model('Post', postSchema);

export { Post };
