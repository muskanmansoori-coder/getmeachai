 'use client'
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Script from "next/script";
import { initiate } from "@/Action/useraction";
import { useSession } from "next-auth/react";
import { Bounce, ToastContainer, toast } from 'react-toastify';
import { useRouter, useSearchParams } from "next/navigation";
import 'react-toastify/dist/ReactToastify.css';





const PaymentPage= ({ username, payments }) => {
  const router =  useRouter();
const searchParams=useSearchParams();

//const[payments, setPayments] =useState([])
const[currentUser, setCurrentUser] =useState({})
    const {data:session} =  useSession();
    const[paymentform, setPaymentform]=useState({
name:"",
message:"",
amount:""
    })
    useEffect(()=>{
        if(searchParams.get("paymentdone") == "true"){
        toast('payments has been made', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
            });
            router.replace(`/${username}`);
        }
       
    },[searchParams, router, username])

    //handlepayChange
    const handlepayChange = (e) => {
        setPaymentform({
            ...paymentform,
            [e.target.id]: e.target.value,
        })
    }
    const pay = async(amount) => {
        if (paymentform.name.trim().length < 3) {
            toast.error("Please enter your name");
            return;
          }
        
          if (paymentform.message.trim().length < 4) {
            toast.error("Please enter a message");
            return;
          }
        let a = await initiate(amount, username, paymentform)
        let orderId=a.id
        var options = {
            "key": process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard
            "amount":a.amount, // Amount is in currency subunits. 
            "currency": "INR",
            "name": "Getmeachai", //your business name
            "description": "",
            "image": "https://example.com/your_logo",
            "order_id": orderId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            "callback_url": `${process.env.NEXT_PUBLIC_BASE_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        };
        //var rzp1 = new Razorpay(options);
        var rzp1 = new window.Razorpay(options);
       
            rzp1.open();
           
        
    }
return(
    <>
   <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
transition={Bounce}
/>
   <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
<div className="relative w-full h-72">
<Image
alt="img"
src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxMjAwLCJ3ZSI6MX0%3D/20.gif?token-hash=DjBBnUNAdb8NxsV51U21CtI1y-fBoKY7u7Eqqq0aItc%3D&token-time=1785801600"
fill

/>

<div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 b">
<Image  width={70} height={70} alt="use" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThPczfaTzB6MvxgfFHe3ha8BQy_WIOqFyWPyfNZfTxyg&s=10"
    className="rounded-full object-cover  border-2 border-gray-800"
/>
</div>

</div>
<div className="text-gray-400 info flex flex-col justify-center items-center my-10">

<span>@{username}</span>
<span>Let's help {username}</span>
<span>{payments.length} payments - {username} has raised ₹{payments.reduce((a, b) => {return a + Number(b.amount);}, 0)}</span>
</div>

<div className="grid grid-cols-2 gap-2 md:mx-24 mb-16 mx-16  ">
    <div  className="p-6 bg-slate-900 text-sm">
        <h2 className="text-2xl font-bold my-4">Supporters</h2>
        <ul>
          
        {payments.length == 0 && <li>No Payments yet</li>}
        {payments.map((curElem, index)=>{
            return(
<li key={index} className="flex gap-2">
<Image  src="/user.png" className="rounded-lg pb-2 w-10 h-10" width={20} height={20} alt="msguser"/> 
<span className="text-sm pb-2">{curElem.name} donated ₹{curElem.amount} with a message "{curElem.message}"</span>
</li>
            )
           
        })} 
       
       

    </ul>
    </div>


    <div className="p-6 bg-slate-900">
    <h2 className="text-2xl font-bold my-4">Make a Payment</h2>
    <div className="flex flex-col gap-2 ">
    <input type="text" id="name" value={paymentform.name} onChange={handlepayChange} className="w-full  p-3 rounded-lg bg-slate-800"   placeholder="Enter Name"/>
    <input type="text" id="message" value={paymentform.message} onChange={handlepayChange} className="w-full  p-3 rounded-lg bg-slate-800"   placeholder="Enter Message"/>
        <input type="text" id="amount" value={paymentform.amount} onChange={handlepayChange} className="w-full  p-3 rounded-lg bg-slate-800"   placeholder="Enter Amount"/>

        <button type="button"   onClick={() => pay(paymentform.amount)} className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 disabled:bg-slate-800 disabled:from-slate-600 disabled:to-gray-500 " disabled={paymentform.name.length<3 || paymentform?.message.length<4 || paymentform.amount.length <1}>Pay</button>
    </div>
    {/*<div className="flex gap-2 mt-5">
    <button className="bg-slate-800  p-3 rounded-lg" onClick={()=>pay(10)}>₹10</button>
    <button className="bg-slate-800  p-3 rounded-lg" onClick={()=>pay(20)}>₹20</button>
    <button className="bg-slate-800  p-3 rounded-lg" onClick={()=>pay(30)}>₹30</button>
    </div>*/}

<div className="flex gap-2 mt-5">
  <button
    className="bg-slate-800 p-3 rounded-lg"
    onClick={() => {
      setPaymentform({
        ...paymentform,
        amount: "10"
      });
      pay(10);
    }}
  >
    ₹10
  </button>

  <button
    className="bg-slate-800 p-3 rounded-lg"
    onClick={() => {
      setPaymentform({
        ...paymentform,
        amount: "20"
      });
      pay(20);
    }}
  >
    ₹20
  </button>

  <button
    className="bg-slate-800 p-3 rounded-lg"
    onClick={() => {
      setPaymentform({
        ...paymentform,
       
        amount: "30"
      });
      pay(30);
    }}
  >
    ₹30
  </button>
</div>


    </div>


</div>

        


    
    
    </>
)
}
export default PaymentPage 