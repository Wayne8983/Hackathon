require('dotenv').config();
const connectdb = require("./Config/db");
const express = require("express");
const app = express();
const port = 3000 || process.env.PORT;
const notesRoutes = require("./Routes/notes.routes");


app.use(express.json());
connectdb();
app.use('/notes',notesRoutes);


app.listen(port,()=>{
    console.log(`App running on port ${port}`);
});