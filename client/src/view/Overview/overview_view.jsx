import { useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa"; // Icon user
import logo from "../../assets/images/logo.png"; // Giả sử bạn có logo

export default function HomeView() {
  const navigate = useNavigate();

  const goLogin = () => navigate("/login");

  return (
    <div className="font-sans min-h-screen bg-black text-white">

      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-gray-800 z-10 fixed top-0 left-0 w-full bg-black">
        <img src={logo} alt="Logo" className="h-10" />
        <nav className="hidden md:flex space-x-8">
          <a href="#about" className="text-lg text-white hover:text-blue-500 transition">About</a>
          <a href="#services" className="text-lg text-white hover:text-blue-500 transition">Services</a>
          <a href="#contact" className="text-lg text-white hover:text-blue-500 transition">Contact</a>
        </nav>
        <div 
          className="cursor-pointer p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition duration-300" 
          onClick={goLogin}
        >
          <FaUser size={24} />
        </div>
      </header>

      {/* Main Content Section */}
      <main className="pt-24 px-8 flex flex-col justify-center items-center space-y-24">

        {/* Section 1 */}
        <section className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-extrabold mb-6 leading-tight">
            Detect Brain Tumors Early with AI Technology
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Use our advanced artificial intelligence system to analyze brain tumor images and detect them at the earliest stage for better treatment outcomes.
          </p>
          <button
            onClick={goLogin}
            className="px-8 py-4 bg-blue-600 text-white text-xl rounded-full hover:bg-blue-700 transition duration-300"
          >
            Get Started
          </button>
        </section>

        {/* Section 2 */}
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-semibold text-white mb-6">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Our system is built using state-of-the-art AI models that provide fast, accurate, and reliable tumor detection. We prioritize user privacy and ensure HIPAA compliance.
          </p>
        </section>

        {/* Section 3 */}
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-semibold text-white mb-6">
            Our Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold text-blue-500 mb-4">Image Analysis</h3>
              <p className="text-gray-300">We analyze brain tumor images to detect abnormalities and classify them into different stages.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold text-blue-500 mb-4">Report Generation</h3>
              <p className="text-gray-300">Our AI generates comprehensive reports that assist doctors in making informed decisions quickly.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold text-blue-500 mb-4">Early Detection</h3>
              <p className="text-gray-300">With early detection, our system helps save lives by identifying tumors in their initial stages.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 text-center text-white mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold text-xl mb-4">About</h4>
            <p className="text-lg">We leverage AI to assist in the early detection of brain tumors, enhancing patient care and outcomes.</p>
          </div>
          <div>
            <h4 className="font-semibold text-xl mb-4">Services</h4>
            <p className="text-lg">Image Analysis</p>
            <p className="text-lg">Report Generation</p>
            <p className="text-lg">Early Detection</p>
          </div>
          <div>
            <h4 className="font-semibold text-xl mb-4">Support</h4>
            <p className="text-lg">FAQ</p>
            <p className="text-lg">Contact Us</p>
          </div>
          <div>
            <h4 className="font-semibold text-xl mb-4">Follow</h4>
            <p className="text-lg">Facebook</p>
            <p className="text-lg">Twitter</p>
            <p className="text-lg">LinkedIn</p>
          </div>
        </div>
        <div className="text-center mt-8 text-sm">
          <p>© 2025 Brain Tumor Detection. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
