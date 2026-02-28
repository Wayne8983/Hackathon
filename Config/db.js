const mongoose = require("mongoose");

const connectdb = async()=>{
    try{
        const connect = await mongoose.connect(process.env.MONGO_URL)
        .then(console.log(`Database connected successfully`));        
    }catch(err){
        console.log(err.message);
        process.exit(1);
    }

}
module.exports = connectdb;