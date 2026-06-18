const express = require("express");
const cors = require("cors");

const Log = require("./logger");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req,res)=>{

    res.json({
        message:"Backend running successfully"
    });

});


app.post("/api/test-log", async(req,res)=>{

    try {

        const result = await Log(
            "backend",
            "info",
            "controller",
            "Test log from backend"
        );


        res.json({
            status:"success",
            result: result
        });


    } catch(error){

        res.status(500).json({
            status:"failed",
            error:error.message
        });

    }

});


app.listen(5001,()=>{

    console.log("Server running on port 5001");

});