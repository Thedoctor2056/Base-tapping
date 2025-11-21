const http = require('http');
const fs = require('fs');
const path = require('path');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  
  // Simple HTML page
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Base Tapping Game</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          .tap-button { 
            width: 200px; 
            height: 200px; 
            background-color: #4CAF50; 
            color: white; 
            font-size: 24px; 
            border: none; 
            border-radius: 50%; 
            cursor: pointer; 
            margin: 20px;
          }
          .tap-button:hover { background-color: #45a049; }
          .points { font-size: 32px; margin: 20px; }
        </style>
      </head>
      <body>
        <h1>Base Tapping Game</h1>
        <div class="points">Points: <span id="points">0</span></div>
        <button class="tap-button" onclick="tap()">TAP</button>
        <p>Click the button to earn points!</p>
        
        <script>
          let points = 0;
          
          function tap() {
            points++;
            document.getElementById('points').textContent = points;
            
            // Add visual feedback
            const button = document.querySelector('.tap-button');
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
              button.style.transform = 'scale(1)';
            }, 100);
          }
        </script>
      </body>
    </html>
  `;
  
  res.end(html);
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});