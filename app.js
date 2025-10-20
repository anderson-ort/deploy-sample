import express from 'express';

let server;

const app = express();


// set server Port
const PORT=8080;


// root endpoint
app.get('/', (req, res) => {
    res.json({message:"Running server on GCP"})
});


// Endpoint to shut down the server
app.post('/shutdown', (req, res) => {
  res.send('Shutting down server...');

  console.log('Received shutdown signal, closing server...');
  // Give the response time to finish sending before closing
  setTimeout(() => {
    server.close(() => {
      console.log('Server closed gracefully.');
      process.exit(0);
    });
  }, 1000);
});

// start server
server = app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}!- http://localhost:${PORT}`);
});

