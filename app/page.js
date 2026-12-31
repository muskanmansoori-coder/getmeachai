"use client";
import Image from "next/image";
import {motion} from "motion/react"
import Link from "next/link";

const Home= () => {
return(
  <>
  <div className="text-white relative flex flex-col items-center justify-center h-[44vh]">
  <Image

    src="/dailyfina-coffee-8347_512.gif"
    alt="Chai"
    width={180}
    height={180}
  />
    <div className="font-bold text-2xl">Buy Me A Chai</div>
    <p className="p-2">
    Support creators with a cup of chai. Every contribution helps bring creative ideas to life and keeps amazing projects growing.

    </p>
    <div className="flex gap-4 mt-2">
      <Link href={"/login"}>
      <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-8 py-2.5 text-center leading-5 rounded-lg">Start Now</button>
      </Link>
   
<Link href={"/about"}>
<button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-8 py-2.5 text-center leading-5 rounded-lg">Learn More</button>
</Link>
   
    </div>
   </div>
   <div className="bg-white h-1 opacity-10"></div>

   <div className="text-white container mx-auto mb-8">

    <h2 className="text-center my-14 font-bold text-2xl">Your Fan Can Buy You A chai</h2>

    <div className="flex justify-around md:flex-row container gap-8 flex-col ">

      <div
      
        className="item space-y-3 flex justify-center items-center flex-col">
          <motion.div
            whileHover={{rotate:360}}
            transition={{ duration: 0.6 }}
          >
          <Image
    
      className="rounded-[50%] bg-gray-400 p-2 text-black"
    src="/boy.gif"
    alt="Chai"
    width={88}
   height={88}
  />
          </motion.div>
      
          <p className="font-bold">Create Your Profile</p>
          <p>Get support from your fans.</p>
      </div>
     {/*2 */}
     <div className="item space-y-3 flex justify-center items-center flex-col">
     <motion.div
            whileHover={{rotate:360}}
            transition={{ duration: 0.6 }}
          >
          <Image
    
      className="rounded-[50%] bg-gray-400 p-2 text-black"
    src="/coin.gif"
    alt="Chai"
    width={88}
   height={88}
  />
          </motion.div>
          <p className="font-bold">Receive Support</p>
          <p>Keep creating with fan support.</p>
      </div>

{/*3 */}
<div className="item space-y-3 flex justify-center items-center flex-col">
<motion.div
            whileHover={{rotate:360}}
            transition={{ duration: 0.6 }}
          >
          <Image
    
      className="rounded-[50%] bg-gray-400 p-2 text-black"
    src="/group.png"
    alt="Chai"
    width={88}
   height={88}
  />
          </motion.div>
          <p className="font-bold">Build Your Community</p>
          <p>Build a community that supports you.</p>
      </div>


    </div>



    <div className="flex justify-around md:flex-row mt-32 container gap-8 flex-col">
{/**4 */}
      <div className="item space-y-3 flex justify-center items-center flex-col ">
     {/*<Image
      
      className="rounded-[50%] bg-gray-400 p-2 text-black"
    src="/boy.gif"
    alt="Chai"
    width={88}
   height={88}
  />*/}
      <motion.div
            whileHover={{rotate:360}}
            transition={{ duration: 0.6 }}
          >
          <Image
    
      className="rounded-[50%] bg-gray-400 p-2 text-black"
    src="/gift.gif"
    alt="Chai"
    width={88}
   height={88}
  />
          </motion.div>
          <p className="font-bold">Send a Gift</p>
          <p>Show your support with a  gift.</p>
      </div>
     {/*5 */}
     <div className="item space-y-3 flex justify-center items-center flex-col">
     <motion.div
            whileHover={{rotate:360}}
            transition={{ duration: 0.6 }}
          >
          <Image
    
      className="rounded-[50%] bg-gray-400 p-2 text-black"
    src="/racket.gif"
    alt="Chai"
    width={88}
   height={88}
  />
          </motion.div>
          <p className="font-bold">Grow Together</p>
          <p>Help creators grow with your support.</p>
      </div>

{/*6 */}
<div className="item space-y-3 flex justify-center items-center flex-col">
<motion.div
            whileHover={{rotate:360}}
            transition={{ duration: 0.6 }}
          >
          <Image
    
      className="rounded-[50%] bg-gray-400 p-2 text-black"
    src="/trophy.gif"
    alt="Chai"
    width={88}
   height={88}
  />
          </motion.div>
          <p className="font-bold">Celebrate Success</p>
          <p>Be part of every creator's success.</p>
      </div>


    </div>
   </div>
  </>
)
}
export default Home;