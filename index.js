const express = require('express')
const app = express();
const port = process.env.PORT || 3000;

const cors = require('cors')

app.get("/", (req,res)=>{
    res.send("users server is running")
});
app.use(cors());
app.use(express.json());


const users = [
    {id:1,name:"Jon Due",email:"jondue@gmail.com"},
    {id:2,name:"Milton",email:"milton@gmail.com"},
    {id:3,name:"Roni",email:"roni@gmail.com"},
    {id:4,name:"Kamal",email:"kamal@gmail.com"},
]
app.get("/users", (req,res)=>{
    res.send(users);
});
app.post("/users",(req,res)=>{
    console.log("users post");
    console.log(req.body);
    const newUser = req.body;
    newUser.id = users.length+1;
    users.push(newUser)
    res.send(newUser)
})

app.listen(port,()=>{
    console.log(`users server is running on port ${port}`);
})