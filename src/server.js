'use strict';
const { otworzBaze } = require('./db');
const { utworzAplikacje } = require('./app');

const port = Number(process.env.PORT) || 3000;
const app = utworzAplikacje(otworzBaze());

app.listen(port, () => {
  console.log(`RezSala działa: http://localhost:${port}/health`);
});
