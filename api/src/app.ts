
import express from 'express';
import { apiV1Router } from './routes/index.js';

const app = express();

app.use(express.json());

app.use('/api/v1', apiV1Router);

export default app;
