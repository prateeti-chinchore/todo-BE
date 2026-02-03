const express = require("express");
const cors = require("cors");
// const filesys = require("fs");
const filesys = require("fs/promises");

const app = express();

// middlewares
app.use(express.json());
app.use(cors());

const PORT = 8080;

app.listen(PORT, ()=>{console.log(`server is running at ${PORT}`)});

// create a GET route
app.get("/todos", async (req, res)=>{
    try{
    const readData = await filesys.readFile("data.json", "utf8");
    const parsedToJson = JSON.parse(readData);
    res.json(parsedToJson);
    }
    catch (err){
        res.status(500).json({message: "Server failed to process your request!"});
    }
});


// create a PUT route
app.put("/todo/:id", async (req, res) =>{
    try{
    const { id } = req.params;
    const { description , done} = req.body;

    const readData = await filesys.readFile("data.json", "utf8");

    const parsedData = JSON.parse(readData);
    const updatedData = parsedData.map((todo)=>{
        if (todo.id == id){
            todo.description = description;
            todo.done = done;

        }
            return todo;    
 
    })

    const updatedDataStringified =  JSON.stringify(updatedData, null, 2);
    await filesys.writeFile("data.json", updatedDataStringified, "utf8");

    res.status(200).json(updatedData);
}

catch (err){
    console.log("error in PUT" ,err);
    res.status(500).json({message: "Server failed to process your request!"});
}




})