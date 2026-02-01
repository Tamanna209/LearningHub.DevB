import express from 'express';

const server=express();

server.get("/", (req, res)=>{
    res.json({msg:'got response'})
})

server.listen(3000, ()=>{
    console.log(`Server started at http://localhost:3000`);
    
})