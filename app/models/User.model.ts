import mongoose, {Schema, Document, Mongoose} from "mongoose";


export interface Message extends Document{
    content : string,
    createdAt : Date
}

export const messageSchema:Schema<Message> = new Schema({
    content : {
        type : String,
        required : true
    },
    createdAt : {
        type : Date,
        required : true
    }
})


export interface User extends Document{
    username : string,
    email : string,
    password : string,
    verifyCode : string,
    verifyCodeExpiry : Date,
    isVerified : boolean,
    isAcceptingMessage : boolean,
    message : Message[]
}

export const userSchema:Schema<User> =  new Schema({
    username : {
        type : String,
        required : [true, "username is required"],
        unique : true,
        toLowerCase : true
    },
    email : {
        type : String,
        required : [true, "email is required"],
        unique : true,
        match : [/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, "Enter a valid email address"]
    },
    password : {
        type : String,
        required : [true, 'password is required'],
    },
    verifyCode : {
        type : String,
        required : [true, 'Verify Code is required'],
    },
    verifyCodeExpiry : {
        type : Date,
        required : [true, 'Verify Code Expiry is required'],
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    isAcceptingMessage : {
        type : Boolean,
        default : true
    },
    message : [messageSchema]
})


const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>('User', userSchema)
export default UserModel