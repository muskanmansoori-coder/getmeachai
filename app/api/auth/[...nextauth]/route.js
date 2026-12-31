import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import AppleProvider from "next-auth/providers/apple";
import EmailProvider from "next-auth/providers/email";
import mongoose from "mongoose";
import User from "@/app/models/User";
import Payment from "@/app/models/Payment";
import connectDb from "@/app/db/connectDb";

 export const authOptions = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
        clientId: process.env.GOOGLE_ID,
        clientSecret: process.env.GOOGLE_SECRET
      }),
],

callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
    if(account.provider === "github" ||   account.provider === "google"){
   //connect to the data base
  await connectDb()
   //check user is already exist in database
const currentUser =await User.findOne({email:user.email})
   if(!currentUser){
    console.log("Creating new user...");
    //create new user
    const newUser = new User({
      name: user.name,
      email:user.email,
  username:user.email.split("@")[0]
    })
    console.log("User saved:", newUser);
    await newUser.save()
    user.name = newUser.username
   }
   else{
    user.name=currentUser.username
   }
   return true;
    }
  },
  async session({session, user, token}){
    await connectDb();
    const dbUser = await User.findOne({email:session.user.email})
    console.log("DB User:", dbUser);
   //session.user.name= dbUser.username
   if (dbUser) {
    session.user.name = dbUser.username;

   
  }
  console.log("Final Session:", session);
    return session;
  }
}

});
//const handler = NextAuth(authOptions);
export { authOptions as GET, authOptions as POST };