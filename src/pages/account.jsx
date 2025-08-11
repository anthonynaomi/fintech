import Navbar from "../components/navbar";
import Bubbles from "../components/bubbles";


const Account = () => {
    return (
        <div className="bg-sky-700 min-h-screen text-white relative">
            <Navbar />
            <Bubbles />
            <div className="flex flex-col items-center justify-center px-6 py-24">
                <h1 className="text-4xl font-bold mb-6">Account Details</h1>
                <p className="max-w-xl text-lg leading-relaxed mb-8">
                    Here you can view and manage your account details.
                </p>

                <div className="w-full max-w-md bg-white text-gray-800 p-6 rounded-md shadow-md">
                    <p className="mb-4">Username: user123</p>
                    <p className="mb-4">Email: anthonynaomi2006@gmail.com</p>
                    <p className="mb-4">Account Created: January 1, 2023</p>
                    <button className="bg-sky-900 w-full text-white px-6 py-3 rounded-md font-semibold hover:bg-sky-950 transition-all">
                        Edit Account
                    </button>
                </div>
               
            </div>
        </div>
    );
}
export default Account;
