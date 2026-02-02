const express = require("express");
const router = express.Router();

const rides = require("../data/rides")
const users = require("../data/users")
// create ride

router.post("/" , (req,res)=>{
   const { riderId } = req.body;
 

  // fetch rider id 
  if (!riderId) {
    return res.status(400).json({ message: "riderId is required" });
  }





    // find rider
    const rider = users.find(u=>u.id == riderId && u.role === 'rider');

    if(!rider){
        return res.status(400).json({ message: "Rider not found" })
    }


    // find available driver

    const driver =  users.find(u=>u.role == 'driver' && u.available == true);

    if(!driver){
      return   res.status(404).json({message: "No drivers available" })
    }




    // assign drivers

    driver.available = false ;

    const ride = {
        id:Date.now(),
        riderId : rider.id,
        driverId : driver.id,
        status:"accepted"
    }
    rides.push(ride)
    res.status(201).json(ride);

})


// GET ALL RIDES
router.get("/", (req, res) => {
  res.json(rides);
});



// complete rides

router.patch("/:id/completed" , (req,res)=>{

  // find ride
  const rideId = req.params.id;

  const ride = rides.find(r=>r.id == rideId)

  if(!ride){
    return res.status(404).json({message: "Ride not found" });
  }
  if (ride.status === "completed") {
    return res.status(400).json({ message: "Ride already completed" });
  }

  //find driver

  const driver =  users.find(u=>u.id == ride.driverId)

    if (!driver) {
    return res.status(404).json({ message: "Driver not found" });
  }

  ride.status = "completed";
  driver.available= true;

    res.status(200).json({
    message:"ride completed successful",
    ride
  })

})
module.exports = router;