const fs = require('fs');

fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error("Error: input.txt file nahi mili!");
        return;
    }

 const lines = data.trim().split('\n').length; 
 const words = data.trim().split(/\s+/).length;

 const result = `Total Lines: ${lines}\nTotal Words: ${words}`;

 fs.writeFile('output.txt', result, (err) => {
        if (err) {
            console.error("File likhne mein error aayi:", err);
            return;
        }
        console.log("Success! Result 'output.txt' mein save ho gaya hai.");
        console.log(result);
    });
});