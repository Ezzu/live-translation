import express from 'express';
import cors from 'cors';
import http from 'http';
import 'dotenv/config';
import { createSocketServer } from 'realtime';

const app = express();
app.use(cors());
const PORT = process.env.PORT;

const server = http.createServer(app);
createSocketServer(server);

app.get('/pulse', (req, res) => {
  res.status(200).send('API is healthy!');
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
