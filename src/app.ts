import express from 'express';

import { codeRouter } from './routes/code.js';
import { decypherRouter } from './routes/decypher.js';
import { fetchRouter } from './routes/fetch.js';
import { hourRouter } from './routes/hour.js';
import { idRouter } from './routes/id.js';
import { insertRouter } from './routes/insert.js';
import { loginRouter } from './routes/login.js';
import { promiseRouter } from './routes/promise.js';
import { reqRouter } from './routes/req.js';
import { result4Router } from './routes/result4.js';
import { sha1Router } from './routes/sha1.js';
import { size2jsonRouter } from './routes/size2json.js';
import { zipperRouter } from './routes/zipper.js';
import { getLogin } from './services/login.js';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers':
      'x-test,x-author,ngrok-skip-browser-warning,Content-Type,Accept,Access-Control-Allow-Headers',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
  });

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

app.use(loginRouter);
app.use(idRouter);
app.use(zipperRouter);
app.use(size2jsonRouter);
app.use(promiseRouter);
app.use(fetchRouter);
app.use(result4Router);
app.use(hourRouter);
app.use(codeRouter);
app.use(sha1Router);
app.use(reqRouter);
app.use(decypherRouter);
app.use(insertRouter);

app.use((_req, res) => {
  res.status(200).set('Content-Type', 'text/plain; charset=utf-8').send(getLogin());
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
