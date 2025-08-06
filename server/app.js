const express = require('express')
const cors = require("cors")
const connectToMongo = require('./config/db')
const contactRoutes = require('./routes/contact');


const app = express()
connectToMongo()
app.use(cors())
app.use(express.json())
const port=5000
app.get('/', (req, res) => {
  res.send('Hello World')
})

app.use('/api', contactRoutes);

app.listen(port, (req, res)=>{
    console.log("Sever running")
})