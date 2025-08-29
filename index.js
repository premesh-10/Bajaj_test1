const express = require('express');
const app = express();

app.use(express.json());

//POST endpoint for /bfhl
app.post('/bfhl', (req, res) => {
    try {
        // Extract the 'data' array from the request body
        const data = req.body.data;

        // 1)  Input validation
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input: 'data' key must be an array."
            });
        }

        // 2) Personal info
        const fullName = "premesh"; 
        const dob = "10112004";             
        const email = "premesh.sai11@gmail.com";
        const rollNumber = "22BCE7614";

        // 3) Data Array
        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let alphabet_string = "";

        data.forEach(item => {
            // Check if item is a number (as a string)
            if (!isNaN(item) && item.trim() !== "") {
                const num = parseInt(item, 10);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(item); 
                } else {
                    odd_numbers.push(item);
                }
            } 
            // Check if item is an alphabet string
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase()); // Convert to uppercase as required
                alphabet_string += item;
            } 
            
            else {
                special_characters.push(item);
            }
        });
        
       
        const reversed_alphabets = alphabet_string.split('').reverse().join('');
        
        // Apply alternating caps to the reversed string
        let concat_string = "";
        for (let i = 0; i < reversed_alphabets.length; i++) {
            if (i % 2 === 0) {
                concat_string += reversed_alphabets[i].toUpperCase();
            } else {
                concat_string += reversed_alphabets[i].toLowerCase();
            }
        }
        
        // 5) Final response
        const response = {
            is_success: true,
            user_id: `${fullName.toLowerCase().replace(/\s/g, '_')}_${dob}`,
            email: email,
            roll_number: rollNumber,
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: sum.toString(), // Return sum as a string
            concat_string: concat_string
        };

       
        return res.status(200).json(response);

    } catch (error) {
        // Exception handling
        console.error("An error occurred:", error);
        return res.status(500).json({
            is_success: false,
            error: "An internal server error occurred."
        });
    }
});

app.get('/', (req, res) => {
    res.status(200).send('API is running. Use POST /bfhl to submit data.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});