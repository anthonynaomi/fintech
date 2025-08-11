const Navbar = () => {
  return (
    <nav className="bg-sky-800 px-6 py-4 flex items-center justify-between ">
      <div className="text-black font-bold text-xl">
        MultiPay
      </div>
      <ul className="flex-1 flex justify-center gap-10 text-black font-semibold text-base">
        <li><a href="/" className="text-black flex items-center hover:text-sky-200">Home</a></li>
        <li><a href="/about us" className="text-black flex items-center hover:text-sky-200">About Us</a></li>
        <li><a href="/contact us" className="text-black flex items-center hover:text-sky-200">Contact Us</a></li>
        <li><a href="/products" className="text-black flex items-center hover:text-sky-200">Products</a></li>
        <li><a href="/help" className="text-black flex items-center hover:text-sky-200">Help</a></li>
      </ul>

      <div className="flex items-center gap-3">
        <button className="bg-sky-900 text-white px-4 py-2 rounded-md text-sm hover:bg-sky-950">Sign In</button>
        <button className="bg-sky-900 text-white px-4 py-2 rounded-md text-sm hover:bg-sky-950">Create Account</button>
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

