const Footer = () => {
  const  currentYear=new Date().getFullYear();
return(
    <footer className="bg-blue-950  text-white flex items-center justify-center px-4 py-20 md:py-0 h-16 ">
 <p className="text-center"> Copyright &copy; {currentYear}  Get me A Chai - All right reserved.
 </p>
    </footer>
)
}
export default Footer;