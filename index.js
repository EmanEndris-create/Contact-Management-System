require('dotenv').config();
const app = require('./app');
const createTables = require('./database/createTable');
const PORT = process.env.PORT || 3000;

async function startServer(){
  try{
    await createTables();
    app.listen(PORT, ()=>{
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  }catch(error){
    console.log('Failed to start the server:', error);
  }
}

startServer();