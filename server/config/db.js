const mongoose = require('mongoose');
require('dotenv').config()
const connectToMongo=()=>{
    mongoose.connect(process.env.MONGO_URI)
    .then(() => { 
      console.log('Connected to MongoDB successfully');
      // Your logic after successful connection
    })
    .catch((error) => {
      console.error('Error connecting to MongoDB:', error);
      // Handle the error appropriately
    });
}
mongoose.set('strictQuery', false);
module.exports = connectToMongo;