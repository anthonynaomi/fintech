import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <nav className="bg-purple-900 px-6 py-4 flex items-center justify-between ">
      <div className="text-white font-bold text-xl">
        MultiPay
      </div>
      <ul className="flex-1 flex justify-center gap-10 text-white font-semibold text-base">
        <Link to="/"><li><a href="/" className="text-white flex items-center hover:text-purple-200">Home</a></li></Link>
        <Link to="/about"><li><a href="/about us" className="text-white flex items-center hover:text-purple-200">About Us</a></li></Link>
        <Link to="/contact"><li><a href="/contact us" className="text-white flex items-center hover:text-purple-200">Contact Us</a></li></Link>
        <Link to="/products"><li><a href="/products" className="text-white flex items-center hover:text-purple-200">Products</a></li></Link>
        <Link to="/help"><li><a href="/help" className="text-white flex items-center hover:text-purple-200">Help</a></li></Link>
      </ul>

      

      <div className="flex items-center gap-3">
        <Link to="/login"><button className="bg-purple-400 text-white px-4 py-2 rounded-md shadow-lg text-sm hover:bg-purple-500">Sign In</button></Link>
        <Link to="/create"><button className="bg-purple-400 text-white px-4 py-2 rounded-md shadow-lg text-sm hover:bg-purple-500">Create Account</button></Link>
        {/* <select className="bg-white text-black px-3 py-2 rounded-md text-sm">
          <option>English</option>
          <option>French</option>
          <option>Yoruba</option>
        </select> */}
      </div>
    </nav>
  );
};

export default Navbar;

