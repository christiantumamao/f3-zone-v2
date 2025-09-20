import User from "../model/userModel.js";

export const createUser = async (req, res) => {
  try {
    const { name, email, selectPlan } = req.body;

    const newUser = new User({
      name, 
      email,
      // age,
      selectPlan,
    });

    await newUser.save();
    res.status(201).json({ message: "User created successfully", user: newUser });
    console.log("post done")
  } catch (error) {
    res.status(400).json({ message: "Error creating user", error: error.message });
  }
};



  // previous task, we remove the age in req.param, becuase it was unnessary. 
