import express from 'express';
import cors from 'cors';
import itemRouter from './routes/item-router.js';
import userRouter from './routes/user-router.js';
import requestLogger from './middlewares/logger.js';
import entryRouter from './routes/entry-router.js';

const hostname = '127.0.0.1';
const app = express();
const port = 3000;

// Configure CORS to allow external frontends to connect.
// Set FRONTEND_ORIGIN env to a specific origin (e.g. http://localhost:5500).
// If not set, fallback to allowing any origin (no credentials).
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || '*';
const corsOptions = FRONTEND_ORIGIN === '*' ? {} : { origin: FRONTEND_ORIGIN, credentials: true };
app.use(cors(corsOptions));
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
