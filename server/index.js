// Runs the backend on your computer
import express from 'express';
import path from 'node:path';
import { app, transporter } from './app.js';

const { PORT = 5000 } = process.env;

transporter
  .verify()
  .then(() => console.log('Mail login OK'))
  .catch((err) => console.error('Mail login failed:', err.message));

// Serve the built React site from the same server
const dist = path.join(import.meta.dirname, '..', 'dist');
app.use(express.static(dist));
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
  res.sendFile(path.join(dist, 'index.html'), (err) => err && next());
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
