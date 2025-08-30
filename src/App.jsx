import Navbar from "./components/navbar";
import Bubbles from "./components/bubbles";
import "./index.css"; // Import your custom CSS
import Footer from "./components/footer"; // Import Footer component




const App = () => {
  return (
    <div className="App bg-purple-300 min-h-screen text-black overflow-hidden relative">
      <Navbar />

      <Bubbles />

      

      <div className="flex flex-col text-black px-6 py-24">
        <h1 className="text-4xl font-bold mb-6">WELCOME!</h1>
        <p className="max-w-xl text-lg leading-relaxed">
          Welcome to Multipay! Your all-in-one platform for global payments.
          With Multipay, you can send money across countries in different
          currencies — Dollars, Naira, and Pounds. Get secure E-cards for each
          currency and enjoy smooth, flexible transactions from anywhere in the
          world. Thank you for choosing Multipay!
        </p>

        <button className="mt-6 bg-purple-900 shadow-lg w-36 text-white px-6 py-3 rounded-md font-semibold hover:bg-purple-950 transition-all">
          Get Started
        </button>

        <hr className="border-t border-white-300 my-10" />
        <div className="ml-1 text-lg text-white font-bold mt-2">
          MULTIPAY CARDS
        </div>

        <div className="flex gap-5">
          <div className="bg-purple-400 rounded-2xl p-6 w-[350px] md:w-[400px] h-[220px] relative shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">MULTIPAY</h3>
              <span className="font-semibold text-white">NGN</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-8 bg-yellow-400 rounded-sm shadow-inner"></div>
              <p className="tracking-widest text-lg text-white font-semibold">
                **** **** **** ****
              </p>
            </div>

            <div className="flex justify-between items-end mt-6">
              <div>
                <p className="text-sm text-white">Name</p>
                <p className="text-md text-white font-bold">
                  Anthony Naomi
                </p>
              </div>
              <div>
                <p className="text-sm text-white">Exp. date</p>
                <p className="text-md text-white font-bold">07/2*</p>
              </div>
            </div>

            <div className="absolute bottom-6 right-6 flex gap-1">
              <div className="w-5 h-5 bg-red-600 rounded-full"></div>
              <div className="w-5 h-5 bg-yellow-400 rounded-full -ml-2 opacity-90"></div>
            </div>
          </div>

          <div className="bg-purple-700 rounded-2xl p-6 w-[350px] md:w-[400px] h-[220px] relative shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">MULTIPAY</h3>
              <span className="font-semibold text-white">NGN</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-8 bg-yellow-400 rounded-sm shadow-inner"></div>
              <p className="tracking-widest text-lg text-white font-semibold">
                **** **** **** ****
              </p>
            </div>

            <div className="flex justify-between items-end mt-6">
              <div>
                <p className="text-sm text-white">Name</p>
                <p className="text-md text-white font-bold">
                  Anthony Naomi
                </p>
              </div>
              <div>
                <p className="text-sm text-white">Exp. date</p>
                <p className="text-md text-white font-bold">07/2*</p>
              </div>
            </div>

            <div className="absolute bottom-6 right-6 flex gap-1">
              <div className="w-5 h-5 bg-red-600 rounded-full"></div>
              <div className="w-5 h-5 bg-yellow-400 rounded-full -ml-2 opacity-90"></div>
            </div>
          </div>

          <div className="bg-purple-900 rounded-2xl p-6 w-[350px] md:w-[400px] h-[220px] relative shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">MULTIPAY</h3>
              <span className="font-semibold text-white">NGN</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-8 bg-yellow-400 rounded-sm shadow-inner"></div>
              <p className="tracking-widest text-lg text-white font-semibold">
                **** **** **** ****
              </p>
            </div>

            <div className="flex justify-between items-end mt-6">
              <div>
                <p className="text-sm text-white">Name</p>
                <p className="text-md text-white font-bold">
                  Anthony Naomi
                </p>
              </div>
              <div>
                <p className="text-sm text-white">Exp. date</p>
                <p className="text-md text-white font-bold">07/2*</p>
              </div>
            </div>

            <div className="absolute bottom-6 right-6 flex gap-1">
              <div className="w-5 h-5 bg-red-600 rounded-full"></div>
              <div className="w-5 h-5 bg-yellow-400 rounded-full -ml-2 opacity-90"></div>
            </div>
          </div> 
        </div>

        <hr className="border-t border-white-300 my-10" />

        
          <h2 className="text-white font-bold text-xl mb-4">MULTIPAY ACCOUNTS</h2>
          <div>
            <div className="bg-purple-400 rounded-full shadow-lg px-4 py-2 flex justify-between items-center mb-3 max-w-md w-full">
              <div className="flex items-center gap-3">
                <img src="/images/dollar.png" alt="Dollar Icon" className="w-6 h-6" />
                <div>
                  <p className="text-white font-semibold">Account balance</p>
                  <p className="text-white font-bold">*******76</p>
                </div>
              </div>
              <span className="text-white font-bold">NGN200000</span>
            </div>

            <div className="bg-purple-400 rounded-full px-4 shadow-lg py-2 flex justify-between items-center mb-3 max-w-md w-full">
              <div className="flex items-center gap-3">
                <img src="/images/dollar.png" alt="Dollar Icon" className="w-6 h-6" />
                <div>
                  <p className="text-white font-semibold">Account balance</p>
                  <p className="text-white font-bold">*******76</p>
                </div>
              </div>
              <span className="text-white font-bold">NGN200000</span>
            </div>

            <div className="bg-purple-400 rounded-full px-4 py-2 flex justify-between items-center shadow-lg mb-3 max-w-md w-full">
              <div className="flex items-center gap-3">
                <img src="/images/dollar.png" alt="Dollar Icon" className="w-6 h-6" />
                <div>
                  <p className="text-white font-semibold">Account balance</p>
                  <p className="text-white font-bold">*******76</p>
                </div>
              </div>
              <span className="text-white font-bold">NGN200000</span>
            </div>
          </div>

          <hr className="border-t border-white-300 my-10" />

          <div className="bg-purple-400 mt-7 py-6">
            <div className="max-w-sm mx-auto bg-purple-600 shadow-lg text-white rounded-full px-6 py-2 text-center text-lg font-semibold">
              Service offers
            </div>
          </div>

          <div className="flex justify-around mt-8 text-white">
            <button className="bg-purple-400 px-6 shadow-lg py-3 rounded-md hover:bg-purple-600 transition-all">
              Electricity
            </button>

            <button className="bg-purple-400 px-6 py-3 shadow-lg rounded-md hover:bg-purple-600 transition-all">
              TV Subscription
            </button>

            <button className="bg-purple-400 px-6 py-3 shadow-lg rounded-md hover:bg-purple-600 transition-all">
              Card Offers
            </button>

            <button className="bg-purple-400 px-6 py-3 shadow-lg rounded-md hover:bg-purple-600 transition-all">
              Transfers
            </button>

            <button className="bg-purple-400 px-6 py-3 shadow-lg rounded-md hover:bg-purple-600 transition-all">
              Loans
            </button>

          </div>

          <hr className="border-t border-white-300 my-10" />





      </div>

      <Footer />

       </div>
    


  );
};

export default App;
