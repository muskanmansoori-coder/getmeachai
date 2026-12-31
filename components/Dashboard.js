import { useEffect, useState } from "react";
import {fetchuser, updateProfile } from "@/Action/useraction";

import { useSession } from "next-auth/react";
import { Bounce, ToastContainer, toast } from 'react-toastify';
import { useSearchParams } from "next/navigation";
import 'react-toastify/dist/ReactToastify.css';

import { useRouter } from "next/navigation";
import Link from "next/link";



const Dashboard = () => {
 const searchParams= useSearchParams();
    const router =  useRouter();
    const { data:session, status} = useSession();
    const[form, setForm]=useState({
        name: "",
        email: "",
        username: "",
        profile: "",
        cover: "",
        razorpayid: "",
        razorpaysecret: "",
      })
     //handleSubmit
  const handleSubmit = async(e)=>{
 

    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    console.log([...formData.entries()]); // 👈 ye print karo
  
    await updateProfile(formData, session.user.name);
   
      toast('profile upload', {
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
      
   
  //alert("Profile upload");

   
  }
  console.log("session",session);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };
  //toast
  
    {/*useEffect(() => {
getData()
        if (!session) {
          router.push("/login");
        }
      }, [router, router]);*/}
     
      useEffect(() => {
        if (status === "loading") return;
      
        if (!session) {
          router.push("/login");
          return;
        }
      
        getData();
      }, [session, status]);
      const getData = async() => {
        if (!session?.user) return;
let u= await fetchuser(session.user.name)


if (u) {
  setForm(prev => ({
    ...prev,
    ...u,
  }));
}
//setForm(u);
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
    <h1 className="font-bold text-center text-3xl mt-5 mb-3">Welcome to your Dashboard</h1>
    <div className="flex flex-col  mx-auto mb-4">

<form className="w-lg mx-auto" onSubmit={handleSubmit}>
<div className="mb-5 ">
    <label htmlFor="name" className="block mb-2.5 text-sm font-medium text-heading"> Name</label>
 
    <input type="text" value={form.name}  onChange={handleChange} name="name" id="name" className="w-full p-3 rounded-lg bg-slate-800 " placeholder="Enter Your Name" required />
  </div>
  <div className="mb-5">
    <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-heading" > email</label>
    <input type="email" value={form.email}  onChange={handleChange} name="email" id="email" className="w-full p-3 rounded-lg bg-slate-800 " placeholder="name@flowbite.com" required />
  </div>
  <div className="mb-5">
    <label htmlFor="username" className="block mb-2.5 text-sm font-medium text-heading"> Username</label>
    <input type="text" value={form.username}  onChange={handleChange}  name="username" id="username" className="w-full p-3 rounded-lg bg-slate-800 " placeholder="Enter Username" required />
  </div>
  <div className="mb-5">
    <label htmlFor="profile" className="block mb-2.5 text-sm font-medium text-heading"> Profile Picture</label>
    <input type="text" value={form.profile}  onChange={handleChange} name="profile" id="profile" className="w-full p-3 rounded-lg bg-slate-800 " placeholder="Enter Profile Picture" required />
  </div>
  <div className="mb-5">
    <label htmlFor="cover" className="block mb-2.5 text-sm font-medium text-heading"> Cover Picture</label>
    <input type="text" value={form.cover}  onChange={handleChange} name="cover" id="cover" className="w-full p-3 rounded-lg bg-slate-800 " placeholder="Enter Cover Picture" required />
  </div>
  <div className="mb-5">
    <label htmlFor="razorpayid" className="block mb-2.5 text-sm font-medium text-heading"> Razorpay Id </label>
    <input type="password" value={form.razorpayid} onChange={handleChange} name="razorpayid" id="razorpayid" className="w-full p-3 rounded-lg bg-slate-800 " placeholder="••••••••" required />
  </div>

  <div className="mb-5">
    <label htmlFor="razorpaysecret" className="block mb-2.5 text-sm font-medium text-heading"> Razorpay Secret </label>
    <input type="password" value={form.razorpaysecret}  onChange={handleChange} name="razorpaysecret" id="razorpaysecret" className="w-full p-3 rounded-lg bg-slate-800 " placeholder="••••••••" required />
  </div>
  <label htmlFor="remember" className="flex items-center mb-5">
    <input id="remember" type="checkbox" value="" className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
    <p className="ms-2 text-sm font-medium text-heading select-none">I agree with the <Link href="https://openai.com/policies/terms-of-use" className="text-blue-500 hover:underline">terms and conditions</Link>.</p>
  </label>
  <button type="submit" className="text-white px-12 rounded bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm  py-2.5 text-center leading-5">Save</button>
</form>

    </div>
    </>
)
}
export default Dashboard