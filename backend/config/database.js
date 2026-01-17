const mongoose = require('mongoose');


const connectDatabase = ()=>{
    mongoose.connect(process.env.MONGO_URI,{
       // useNewUrlParser:true,
       // useUnifiedTopology:true
    }).then(con=>{
        console.log(`MongoDB is connected to the host: ${con.connection.host}`);
    })
    .catch((err) => {
    console.error(`Error connecting to MongoDB: ${err.message}`);
    process.exit(1); // Exit process with failure
  });

};

module.exports = connectDatabase;