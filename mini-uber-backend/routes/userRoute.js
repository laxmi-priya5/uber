const express = require("express");

const router = express.Router();

const users = require("../data/users")

// create user

router.post("/" , (req,res)=>{
    const {name , role} = req.body;

    if(!name || !role){
        return res.status(400).json({message:"name and role both required"})
    }

    const user = {
        id:Date.now(),
        name , 
        role, //  rider or driver
        available:role === "driver"?true:false
    };

    users.push(user);
    res.status(201).json(user)


})

// get all users

router.get("/" , (req,res)=>{
    res.json(users);
})


// // TOGGLE DRIVER AVAILABILITY
// router.patch("/:id/availability", (req, res) => {
//   const user = users.find(u => u.id == req.params.id);

//   if (!user || user.role !== "driver") {
//     return res.status(404).json({ message: "Driver not found" });
//   }

//   user.available = !user.available;
//   res.json(user);
// });

module.exports = router;