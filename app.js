const express = require("express");
require("./config/dbConnect");
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.get("/", (req, res) =>{
    res.send("Root page");
})


app.get("/headers", (req,res)=>{
    const headers = req.headers;
    res.send(headers);
});

app.get("/about", (req,res)=>res.send(req.about));
app.use("/api/inventory", require("./routes/inventoryRoutes"));



app.listen(3000,()=>{
    console.log("Server running at port 3000")
});