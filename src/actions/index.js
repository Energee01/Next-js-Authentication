"use server";

import connectToDb from "@/database";
import User from "@/models";
import bcryptjs from "bcryptjs"


export async function regUserAction(formData){
     await connectToDb();
     try{
        const {userName, email, password} = formData;
        const checkUser = await User.findOne({email});
        if(checkUser){
            return{
                success: false,
                message: "User already exists"
            }
        }


        const hashedPassword = await bcryptjs.hash(password, 10);

        const newUser = new User({
            userName,
            email,
            password: hashedPassword
        });

        const savedUser = await newUser.save();

        if(savedUser){
            return {
                success: true,
                message: "User Saved successfully"
            }
        }

    }catch(error){
        console.error("Error Occurred", error);
        return{
            success: false,
            message: "Something went wrong"
        }
    }
}