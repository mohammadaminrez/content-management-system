import mongoose from 'mongoose';
import { ApiResponse } from '../utils/api-response.js';
import { ApiError } from '../utils/api-error.js';

const healthCheck = async (req, res) => {

  if (mongoose.connection.readyState !== 1) {
    throw new ApiError(503, 'Database is not connected');
  }

  res.status(200).json(new ApiResponse(200, { status: 'OK' }, 'Server is running'));
};

export { healthCheck };
