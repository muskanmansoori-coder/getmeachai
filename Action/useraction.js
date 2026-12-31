'use server'
import Razorpay from "razorpay";

import Payment from "@/app/models/Payment";
import connectDb from "@/app/db/connectDb";
import User from "@/app/models/User";


export const initiate = async(amount, to_username, paymentform) => {
  try {
    await connectDb();
var instance = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  throw new Error("Razorpay credentials missing");
}

let options = {
    amount:Number.parseInt(amount) *100,
    currency:"INR",

}
let x =await instance.orders.create(options)

//create payment objectkey_id: process.env.NEXT_PUBLIC_KEY_ID,

console.log("paymentform",paymentform);
console.log("name",paymentform.name);
console.log("PAYMENT FORM:", paymentform);
console.log("PAYMENT NAME:", paymentform?.name);
console.log("PAYMENT MESSAGE:", paymentform?.message);
await Payment.create({
  oid:x.id,
amount:amount,
to_user:to_username,
name:paymentform.name,
message:paymentform.message,

})
return x;
  } catch (error) {
    console.log("RAZORPAY STATUS:", error.statusCode);
    console.log("RAZORPAY ERROR:", error.error);
    console.log("RAZORPAY MESSAGE:", error.message);
  
    throw error;
  }



}

{/*export const fetchuser = async(username) =>{
await connectDb();
let u = await User.findOne({username:username})
let user = u.toObject({flattenobjectIds:true})
return user
}*/}
export const fetchuser = async (username) => {
    await connectDb();
  
    const user = await User.findOne({ username }).lean();
  
    if (!user) return null;
  
    return {
      ...user,
      _id: user._id.toString(),
    };
  };
{/*export const fetchpayments = async(username) => {
await connectDb()
let p=await Payment.find({to_user:username}).sort({amount:-1})
return p
}*/}
export const fetchpayments = async (username) => {
  await connectDb();

  const payments = await Payment.find({ to_user: username })
    .sort({ amount: -1 })
    .lean();

  return payments.map((payment) => ({
    ...payment,
    _id: payment._id.toString(),
  }));
};


export const updateProfile =async (data, oldusername ) => {
await connectDb()
let ndata = Object.fromEntries(data.entries())
console.log("ndata",ndata);
if(oldusername !== ndata.username){
    let u = await User.findOne({username:ndata.username})
    console.log("DB Before:", User);
    if(u){
        return {error:"username already exist"}
    }
}
const result = await User.updateOne({email:ndata.email},{$set:{
    name: ndata.name,
      email: ndata.email,
      username: ndata.username,
      profile: ndata.profile,
      cover: ndata.cover,
      razorpayid: ndata.razorpayid,
      razorpaysecret: ndata.razorpaysecret,
}})
console.log("result",result);
await Payment.updateMany({to_user:oldusername}, {to_user:ndata.username})

const updatedUser = await User.findOne({ email: ndata.email });
console.log("updateduser",updatedUser);
}



  

  
