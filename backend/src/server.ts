import express from "express";
const app = express();
app.use(express.json());
const users: any[] = [];
const PORT = 5000;
app.get("/",(req, res) =>{
    res.json({
        message: "AI Fintech Wallet Backend Running",
        status:"success",
    });

});

app.post("/signup", (req, res) => {
   const {name, email, password} = req.body;
   if(!name || !email || !password){
    return res.status(400).json({
        message:"All Fields Are Required!",
    });
   }
   const newUser = {
    id: users.length + 1,
    name,
    email,
    password
   };
   users.push(newUser);

   res.status(201).json({
    message:`User Created Successfully ${newUser.name}`,
    user:newUser
   });
});

app.get("/users", (req, res) => {
    res.json(users);
})

app.listen(PORT,()=>{
    console.log(`Server Running on PORT ${PORT}`);
});