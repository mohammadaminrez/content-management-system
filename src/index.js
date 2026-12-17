import 'dotenv/config';
import app from './app.js';
import connectDB from './db/index.js';

const port = process.env.PORT || 8080;

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`App is listening on localhost:${port}`);
  });
});
