import express from 'express';

const server=express();


server.listen(3000, ()=>{
    console.log(`Server started at http://localhost:3000`);
    
})