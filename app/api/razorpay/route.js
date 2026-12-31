import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";

import Razorpay from "razorpay";


import connectDb from "@/app/db/connectDb";
import Payment from "@/app/models/Payment";


   

{/*export const Post = async(req) => {*/}
   {/*} export async function POST(request) {
await connectDb();
let body = await request.formData();
body = Object.fromEntries(body);

//check if razorpay is present on the Server
let p = await Payment.findOne({oid:body.razorpay_order_id})
if(!p){
    return NextResponse.error("Order is not found")
}

//verify the payment
let xx= await validatePaymentVerification(body);
return NextResponse.redirect(
    new URL(`/${p.to_user}?paymentdone=true`, request.url)
  );
}*/}






{/*export async function POST(request) {
    await connectDb();
    let body = await request.formData();
    body = Object.fromEntries(body);
    
    //check if razorpay is present on the Server
    let p = await Payment.findOne({oid:body.razorpay_order_id})
    if(!p){
        return NextResponse.error("Order is not found")
    }
    
    //verify the payment
    const verified = validatePaymentVerification(
        {
          order_id: body.razorpay_order_id,
          payment_id: body.razorpay_payment_id,
        },
        body.razorpay_signature,
        process.env.RAZORPAY_KEY_SECRET
      );
    //let xx= await validatePaymentVerification(body);
    return NextResponse.redirect(
        new URL(`/${p.to_user}?paymentdone=true`, request.url)
      );
    }*/}


    export async function POST(request) {
      await connectDb();
    
      let body = await request.formData();
      body = Object.fromEntries(body);
    
      // Check if payment exists
      let p = await Payment.findOne({
        oid: body.razorpay_order_id
      });
    
      if (!p) {
        return NextResponse.json(
          { error: "Order is not found" },
          { status: 404 }
        );
      }
    
      // Verify payment
      const verified = validatePaymentVerification(
        {
          order_id: body.razorpay_order_id,
          payment_id: body.razorpay_payment_id,
        },
        body.razorpay_signature,
        process.env.RAZORPAY_KEY_SECRET
      );
    
      if (!verified) {
        return NextResponse.json(
          { error: "Payment verification failed" },
          { status: 400 }
        );
      }
    
      // Payment success
      return NextResponse.redirect(
        new URL(`/${p.to_user}?paymentdone=true`, request.url)
      );
    }

