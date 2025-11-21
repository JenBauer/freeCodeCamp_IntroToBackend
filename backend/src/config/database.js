import mongoose from "mongoose"; //DB connection - npm i mongoose

const connectDB = async () => { //this task must finish before the next begins
    try {
        const connectionInstance = await mongoose.connect
        (`${process.env.MONGODBURI}`) //connect using the URI variable
        console.log(`MongoDB connected: ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log("MongoDB connection failed", error)
        process.exit(1)
    }
}

export default connectDB;