'use client'



import Dashboard from "@/components/Dashboard";
import { Suspense, useEffect } from "react";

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
   <Suspense fallback={<div>Loading Dashboard...</div>}>
   <Dashboard />
 </Suspense>
)
}
export default dashboard;
