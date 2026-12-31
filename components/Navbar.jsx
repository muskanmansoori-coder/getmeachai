'use client'
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";


const Navbar = () => {
    const[showdropDown, setShowdropDown]= useState(false)
 
    const { data: session } = useSession();
return(
    <nav className="bg-black  text-white flex flex-row items-center justify-between px-4 h-10 bg-blue-950">

        <div>
          <Link className="flex  gap-2 logo font-bold text-lg   flex-row  items-center " href={"/"}>
        <Image
    src="/dailyfina-coffee-8347_512.gif"
    alt="Chai"
    width={35}
    height={35}
  />
           <span className="text-center text-sm md:text-xl lg:text-3xl">GetMe Chai</span>
           </Link>
           </div>

            
   <div className="flex">    

    {session && 
    <div className="relative inline-block">
 

     
<button id="dropdownDefaultButton" onClick={()=>{setShowdropDown(!showdropDown)}} onBlur={()=>{setTimeout(()=>{setShowdropDown(false)
},1000)}} data-dropdown-toggle="dropdown" className=" w-56 md:w-md md:h-6 rounded-lg inline-flex items-center justify-center text-white mr-4 bg-blue-600 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
  Welcome {session?.user?.email}
  <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7"/></svg>
</button>



<div id="dropdown" className={ `mt-1 flex flex-wrap justify-center gap-2 absolute z-50 ${showdropDown? "":"hidden"}   bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44`}>
    <ul className="p-2  text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton">
  <li>
    <Link href={"/dashboard"} className="inline-flex items-center w-full p-2 hover:bg-gray-500 hover:text-heading rounded">Dashboard
    </Link>
  </li>
     
      <li>
        <Link href={`/${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-gray-500 hover:text-heading rounded">Your Page</Link>
      </li>
      <li>
        <Link href="#" className="inline-flex items-center w-full p-2 hover:bg-gray-500 hover:text-heading rounded" onClick={()=>{signOut({ callbackUrl: "/" })}}>Sign out</Link>
      </li>
    </ul>
</div>

</div>
  }
   

  {/*{session && <Link href={"/dashboard"}>
            <button type="button"  className=" mr-4 text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-base text-sm px-6 py-1.5 text-center leading-5 rounded-lg">Dashboard</button>
            </Link> }*/}

            {session && 
            <button onClick={() => signOut({ callbackUrl: "/" })} type="button" className=" mr-4 text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-base text-sm px-6 py-1.5 text-center leading-5 rounded-lg">Logout</button>
           }

{!session && <Link href={"/login"}>
            <button type="button"  className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-base text-sm px-6 py-1.5 text-center leading-5 rounded-lg">Login</button>
            </Link> }
            
            
    
            </div>
   
    </nav>
)
}
export default Navbar;