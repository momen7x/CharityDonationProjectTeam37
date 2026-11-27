'use strict';
// Runs the service on your PC: npm run dev  ->  http://localhost:3001/api/health
require('dotenv').config();
const app = require('./app');

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`campaign-service listening on http://localhost:${port}`));
