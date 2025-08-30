import Navbar from "../components/navbar";
import Bubbles from "../components/bubbles";

const Create = () => {
    return (
        <div className="bg-purple-300 min-h-screen text-white relative">
            <Navbar />
            <Bubbles />
            <div className="flex flex-col items-center justify-center px-6 py-24">
                <h1 className="text-4xl font-bold mb-6">Create Account</h1>
                <p className="max-w-xl text-lg leading-relaxed mb-8">
                    Fill in the details below to create your account.
                </p>

                <form className="w-full max-w-md">
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2" htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            className="w-full p-3 bg-white text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2" htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="w-full p-3 bg-white text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="w-full p-3 bg-white text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                            required
                        />
                    </div>

                    <button type="submit" className="bg-purple-900 w-full text-white px-6 py-3 rounded-md font-semibold hover:bg-sky-950 transition-all">
                        Create Account
                    </button>
                </form>

              
            </div>
        </div>
    );
};
export default Create;