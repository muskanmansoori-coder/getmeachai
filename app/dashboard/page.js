'use client'



import Dashboard from "@/components/Dashboard";
import { useEffect } from "react";

const dashboard = () => {

//static title client comp
   useEffect(() => {
      document.title = "Dashboard| Get Me A Chai";
    }, []);
    
    //dynamic title client comp
    {/** useEffect(() => {
    document.title = `${username} | Get Me A Chai`;
  }, [username]); */}
  
 

    
return(
   <Dashboard/>
)
}
export default dashboard;
