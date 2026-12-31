import Image from "next/image";
import PaymentPage from "@/components/PaymentPage"
import connectDb from "../db/connectDb";
import { fetchpayments } from "@/Action/useraction";
import { notFound } from "next/navigation";
import User from "../models/User";
import { Suspense } from "react";
const UserData = async(props) => {
  
 await  connectDb()
    const params = await props.params;
    const payments = await fetchpayments(params.username);
    console.log("params", params);
    const checkUser = async() => {
        let u= await User.findOne({username:params.username})
        if(!u){
            return notFound();
        }
    }
    await checkUser();
    
   

    return(
        <div>
             <Suspense fallback={<div>Loading Payment Page...</div>}>
        <PaymentPage
          username={params.username}
          payments={payments}
        />
      </Suspense>
           
        </div>
        
     )
}
 
 
 export default UserData;

 //static title for server com
 {/*export const metadata={
    title:"muskan"
 }*/}

 //dynamic title for server compo
export async function generateMetadata(props) {
    const params = await props.params;
  return{
    title:` Support ${params.username} Get Me A chai`
  }  
}
 {/*<div>

    <div className="relative w-7xl h-72">
    <Image
    alt="img"
  src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxMjAwLCJ3ZSI6MX0%3D/20.gif?token-hash=DjBBnUNAdb8NxsV51U21CtI1y-fBoKY7u7Eqqq0aItc%3D&token-time=1785801600"
fill

/>

<div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 b">
    <Image  width={70} height={70} alt="use" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmMLszp9bzFSEzYC6YIMNrKzT8-50iFvDap7tPqDPTDQ&s=10"
        className="rounded-full object-cover  border-2 border-gray-800"
    />
</div>

</div>
<div className="text-gray-400 info flex flex-col justify-center items-center my-10">

    <span>@{params.username}</span>
    <span>Creating Animated art for VTT's</span>
    <span>26,161 members112<span className="text-2xl">.</span>Posts<span className="text-2xl">.</span>$16,530/release</span>
    </div>

    <div className="grid grid-cols-2 gap-2 mx-24 mb-16   ">
        <div  className="p-6 bg-slate-900">
            <h2 className="text-2xl font-bold my-4">Supporters</h2>
            <ul>
            <li>Rohan donated $30 with a message "Keep building projects! "</li>

<li className="flex gap-2"><Image src="/user.png" className="rounded-lg" width={20} height={20} alt="msguser"/> Priya donated $20 with a message "Your work is  Keep going!"</li>
<li className="flex gap-2"><Image src="/user.png" className="rounded-lg" width={20} height={20} alt="msguser"/> Priya donated $20 with a message "Your work is  Keep going!"</li>
<li className="flex gap-2"><Image src="/user.png" className="rounded-lg" width={20} height={20} alt="msguser"/> Priya donated $20 with a message "Your work is  Keep going!"</li>
<li className="flex gap-2"><Image src="/user.png" className="rounded-lg" width={20} height={20} alt="msguser"/> Priya donated $20 with a message "Your work is  Keep going!"</li>
<li className="flex gap-2"><Image src="/user.png" className="rounded-lg" width={20} height={20} alt="msguser"/> Priya donated $20 with a message "Your work is  Keep going!"</li>
<li className="flex gap-2"><Image src="/user.png" className="rounded-lg" width={20} height={20} alt="msguser"/> Priya donated $20 with a message "Your work is  Keep going!"</li>
            </ul>
        </div>


        <div className="p-6 bg-slate-900">
        <h2 className="text-2xl font-bold my-4">Make a Payment</h2>
        <div className="flex flex-col gap-2 ">
        <input type="text" className="w-full  p-3 rounded-lg bg-slate-800"   placeholder="Enter Name"/>
        <input type="text" className="w-full  p-3 rounded-lg bg-slate-800"   placeholder="Enter Message"/>
            <input type="text" className="w-full  p-3 rounded-lg bg-slate-800"   placeholder="Enter Amount"/>
 
            <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Pay</button>
        </div>
        <div className="flex gap-2 mt-5">
        <button className="bg-slate-800  p-3 rounded-lg">$10</button>
        <button className="bg-slate-800  p-3 rounded-lg">$20</button>
        <button className="bg-slate-800  p-3 rounded-lg">$30</button>
        </div>
        </div>


    </div>
     </div>*/}


 



