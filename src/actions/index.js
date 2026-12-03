"use server";

import connectToDb from "@/database";
import User from "@/models";
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";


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
};


export async function loginUserAction(formData) {
    await connectToDb();

    try{
         const {email, password } = formData;

         //check if user exist in the database

        const existingUser = await User.findOne({email});
        if(!existingUser) {
            return {
                success: false,
                message: "User doesn't exist"
            }
        }

        //check if password is valid
        const validPassword = await bcryptjs.compare(password, existingUser.password)
        if(!validPassword) {
            return {
                message: "Invalid Credentials",
                success: false
            }
        }

        //create token data
        const createTokenData = {
            id: existingUser._id,
            userName : existingUser.userName,
            email: existingUser.email
        }


        const token = jwt.sign(createTokenData, process.env.JWT_KEY,{expiresIn: "1d"});

        //storing the token in cookies
        const cookieStore = await cookies();
        cookieStore.set('token', token);

        return {
            success: true,
            message: "User logged-in successfully"
        }



    }catch(error){
        console.error("Error occurred", error);
        return{
            success: false,
            message: "Something went wrong"
        }
    }
}

export async function fetchAuthUserAction() {
    await connectToDb()
    try{
        //get the cookie first
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value || "";
        if(token === '') {
            return {
                success: false,
                message: "Invalid Token"
            };
        }

        const decodedToken = jwt.verify(token, process.env.JWT_KEY);
        const getUserInfo = await User.findOne({_id : decodedToken.id});


        if(getUserInfo) {
            return{
                success: true,
                data: JSON.parse(JSON.stringify(getUserInfo))
            };
        }
        
    }catch(error){
        console.error("Error occurred", error);
        return{
            success: false,
            message: "Something went wrong"

        }
    }
}


export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("token");
}