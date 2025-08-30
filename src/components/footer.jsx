const Footer = () => {
    return (
        <footer className="bg-purple-900 text-white py-6">
        <div className="container w-full text-center">
            <p className="text-sm">
            &copy; {new Date().getFullYear()} Multipay Project. All rights reserved.
            </p>
        </div>
        </footer>
    );
    };

export default Footer;