import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,      
  },
  email: {
    type: String,
    required: true,
    unique: true,         
  },
  // age: {
  //   type: Number, 
  //   default: 18,         
  // },
  selectPlan: {
    type: String, 
    required: true,         
  },
  createdAt: {
    type: Date, 
    default: Date.now,    
  },
}, { timestamps: true })


const User = mongoose.model("User", userSchema);

export default User;



// previous task, we remove the age, becuase it was unnecessary.