import mongoose, { Schema } from 'mongoose';
import { AvailablePostStatuses, DEFAULT_AUTHOR, DEFAULT_POST_STATUS } from '../utils/constants.js';

const postSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    body: {
      type: String,
      required: true,
    },
    hashtags: {
      type: [{ type: String, trim: true, lowercase: true }],
      default: [],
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
