import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    // Handles form submission, navigates to the search results, and clears the input
    const handleSubmit = (e) => {
        e.preventDefault();
        // Check if search term is not empty or just whitespace
        if (search.trim()) {
            // Navigate to the search route
            navigate(`/search/${encodeURIComponent(search.trim())}`);
            setSearch("");
        }
    }

    return (
        // Main navigation container: dark background, padding, shadow.
        // Uses flex for layout, stacks vertically on mobile, then horizontally on medium screens and up.
        <nav className="bg-gray-900 text-white p-4 shadow-xl sticky top-0 z-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">

                {/* Logo/Title Section */}
                <h2 className="text-3xl font-extrabold tracking-tight mb-4 md:mb-0">
                    {/* Link styles: large text, specific color, smooth hover effect */}
                    <Link 
                        to="/" 
                        className="text-indigo-400 hover:text-indigo-300 transition duration-300 transform hover:scale-105"
                    >
                        News Hub
                    </Link>
                </h2>

                {/* Category Links Section - Centered on desktop */}
                <ul className="flex flex-wrap justify-center items-center space-x-4 md:space-x-6 text-sm md:text-base font-medium mb-4 md:mb-0">
                    {/* Links with text and hover effects */}
                    <li>
                        <Link to="/category/business" className="text-gray-300 hover:text-indigo-400 transition duration-300">Business</Link>
                    </li>
                    <li>
                        <Link to="/category/technology" className="text-gray-300 hover:text-indigo-400 transition duration-300">Technology</Link>
                    </li>
                    <li>
                        <Link to="/category/sports" className="text-gray-300 hover:text-indigo-400 transition duration-300">Sports</Link>
                    </li>
                    <li>
                        <Link to="/category/health" className="text-gray-300 hover:text-indigo-400 transition duration-300">Health</Link>
                    </li>
                </ul>

                {/* Search Form Section */}
                <form onSubmit={handleSubmit} className="w-full max-w-sm md:w-auto">
                    <div className="relative">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search news..."
                            // Input styling: padding, rounded corners, dark background, focus ring
                            className="w-full px-4 py-2 text-sm rounded-full border border-gray-700 bg-gray-800 text-white placeholder-gray-500 
                                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                        />
                        {/* Optional search icon (using a simple SVG for aesthetics) */}
                        <svg 
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" 
                            xmlns="http://www.w3.org/2000/svg" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2} 
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                            />
                        </svg>
                    </div>
                </form>
            </div>
        </nav>
    )
}

export default Navbar;
