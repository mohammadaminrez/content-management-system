import morgan from 'morgan';

// 'dev' gives short colored output for local work;
// 'combined' is the standard Apache log format for production.
const format = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';

const logger = morgan(format, {
  // Skip request logging while tests run to keep the output clean.
  skip: () => process.env.NODE_ENV === 'test',
});

export { logger };
