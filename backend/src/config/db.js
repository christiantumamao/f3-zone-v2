import mongoose from "mongoose";


const connectDB = async function() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log("the monggo is successfully connecteddddd!!!!")
  } catch (error) {
    console.error("error in connecting monggoDB", error)
  }
}


export default connectDB;