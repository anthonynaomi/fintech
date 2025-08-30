import Navbar from "../components/navbar";
import Bubbles from "../components/bubbles";


const About = () => {
  return (
    <div className="bg-purple-300 min-h-screen text-white relative">
      <Navbar />
      <Bubbles />

      <div className="flex flex-col items-center justify-center px-6 py-24">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <p className="max-w-xl text-lg leading-relaxed mb-8">
          Multipay is dedicated to providing a seamless payment experience across the globe. Our platform allows users to send and receive money in various currencies, ensuring flexibility and security in every transaction.
        </p>

        <button className="bg-purple-900 w-36 text-white px-6 py-3 rounded-md font-semibold hover:bg-sky-950 transition-all">
          Learn More
        </button>

        
      </div>
    </div>
  );
}
export default About;