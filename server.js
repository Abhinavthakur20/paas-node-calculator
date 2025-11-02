const express = require('express');
const path = require('path');
const app = express();

// Set the port. Heroku uses process.env.PORT, and we use 3000 for local testing.
const PORT = process.env.PORT || 3000; 

// Middleware to serve static files (index.html, style.css) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public'))); 

// Middleware to parse URL-encoded bodies (to read the data sent from the HTML form)
app.use(express.urlencoded({ extended: true }));

// GET route: Serves the main calculator page (index.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST route: Handles the calculation when the 'Calculate' button is pressed
app.post('/calculate', (req, res) => {
    // Extract data from the form
    const num1 = parseFloat(req.body.num1);
    const num2 = parseFloat(req.body.num2);
    const operator = req.body.operator;
    let result;
    let operatorSymbol = '';

    // Perform the arithmetic
    switch (operator) {
        case 'add': 
            result = num1 + num2; 
            operatorSymbol = '+';
            break;
        case 'subtract': 
            result = num1 - num2; 
            operatorSymbol = '-';
            break;
        case 'multiply': 
            result = num1 * num2; 
            operatorSymbol = '*';
            break;
        case 'divide': 
            if (num2 === 0) {
                result = 'Error: Cannot divide by zero';
            } else {
                result = num1 / num2;
            }
            operatorSymbol = '/';
            break;
        default: 
            result = 'Invalid Operation';
    }
    
    // Sends back a new HTML page displaying the result
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="calculator">
                <h1>Calculation Result</h1>
                <p class="result-text">${num1} ${operatorSymbol} ${num2} = 
                <strong>${result}</strong></p>
                <a href="/" class="back-button">Perform Another Calculation</a>
            </div>
        </body>
        </html>
    `);
});

// Start the server and listen on the correct port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});