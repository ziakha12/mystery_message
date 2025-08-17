import dbConnect from "@/app/lib/dbConnect";
import userModel from "@/app/models/User.model";
import { ApiResponse } from "@/app/types/ApiResponse";
import bcryptjs from "bcryptjs";
import { sendVerificationEmail } from "@/app/helpers/sendVerificationCode";

export async function POST(request : Request){
    await dbConnect()
    try {

        const {username, email, password} = await request.json()
        
    } catch (error) {
        console.log('error registering user', error)
        return Response.json(
            {
                success : false,
                message : "Error Registering User"
            },
            {
                status : 500
            }
        )
    }
}