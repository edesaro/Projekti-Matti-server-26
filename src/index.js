import express from 'express';
import cors from 'cors';
import itemRouter from './routes/item-router.js';
import userRouter from './routes/user-router.js';
import requestLogger from './middlewares/logger.js';
import entryRouter from './routes/entry-router.js';

const hostname = '127.0.0.1';
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use('/', express.static('public'));
app.use(requestLogger);

app.get('/api', (req, res) => {
  res.send('Teacher example Health Diary API!');
});

app.use('/api/users', userRouter);
app.use('/api/entries', entryRouter);
app.use('/api/items', itemRouter);

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
