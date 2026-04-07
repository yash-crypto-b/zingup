import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import { serve } from 'inngest/express'; // ← missing import
import supabase from './configs/db.js';
import { inngest, functions } from './inngest/index.js';

console.log("Supabase initialized");

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => res.send('server is running'));
app.use('/api/inngest', serve({ client: inngest, functions })); // ← server → serve

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`server is running on the port ${PORT}`);
});