// 1. Import the necessary modules
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

// 2. Create the express app
const app = express();

// 3. Configure the app
app.use(bodyParser.json());
app.use(cors());


// 4. Define the port
const PORT = process.env.PORT || 5000;

// 5. Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});