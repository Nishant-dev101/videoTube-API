import mongoose, { Mongoose } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: [true], // custom error are available
    },
    avatar: {
      type: String,
      required: [true, " Password is required"],
    },
    coverImage: {
      type: String,
    },
    watchHistory: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Video",
      },
    ],
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true }
);

// userSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next()

//   this.password = await bcrypt.hash(this.password, 10);
//   next()
// });

userSchema.methods.isPasswordCorrect = async function (password) {

  if(password == this.password) return true
   else return false 
};

 userSchema.methods.generateAccessToken = function () {
   return jwt.sign(
    {
      _id : this._id,
      email : this.email,
      userName : this.userName,
      fullName : this.fullName
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn : process.env.ACCESS_TOKEN_EXPIRY
    }
   )
  }
 
 userSchema.methods.generateRefreshToken = function () {
   return jwt.sign(
    {
      _id : this._id,
      email : this.email,
      userName : this.userName,
      fullName : this.fullName
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn : process.env.REFRESH_TOKEN_EXPIRY
    }
   )
 }



export const User = mongoose.model("User", userSchema);
