import express from 'express';
import { Request, Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'Welcome to Real Time Protocol Playground Server' });
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
