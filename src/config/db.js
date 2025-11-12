import { ENV } from "./env.js";
import mongoose from "mongoose";
import chalk from 'chalk';




export const connectDB = async ()=>{
    try {
        await mongoose.connect (ENV.MONGO_URI)
        console.log(chalk.bgCyanBright.italic.bold("Connected to DB Successfully!"));
        
    } catch (error) {
        console.log("Error connecting to MONGODB");
        process.exit(1)
        
    }
} 