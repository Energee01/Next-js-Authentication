import mongoose from "mongoose";


const connectToDb = async ()=>{
    try{

        const connectionUrl= await mongoose.connect(process.env.MONGO_URI);
        if(connectionUrl){
            return{
                success: true,
                message: "Database connected successfully"
            }
        }

    }catch(error){
        console.error("Something went wrong with Database, fix that bitch!!", error);
        return{
            success: false,
            message: "Database Failed to connect"
        }
    }
}

export default connectToDb;