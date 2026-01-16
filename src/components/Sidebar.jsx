import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    AiFillHome,
    AiOutlineUser,
    AiOutlineFileText,
    AiOutlineProject,
    AiOutlineSafetyCertificate,
    AiOutlineMail,
    AiOutlineMenu,
    AiOutlineClose
} from 'react-icons/ai';
import { FaTools, FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Sidebar = () => {
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false); // For mobile responsiveness

    const menuItems = [
        { id: 1, name: 'Home', path: '/', icon: <AiFillHome /> },
        { id: 2, name: 'About', path: '/about', icon: <AiOutlineUser /> },
        { id: 3, name: 'Skills', path: '/skills', icon: <FaTools /> },
        { id: 4, name: 'Resume', path: '/resume', icon: <AiOutlineFileText /> },
        { id: 5, name: 'Projects', path: '/projects', icon: <AiOutlineProject /> },
        { id: 6, name: 'Certificates', path: '/certificates', icon: <AiOutlineSafetyCertificate /> },
        { id: 7, name: 'Contact', path: '/contact', icon: <AiOutlineMail /> },
    ];

    const sidebarClasses = `
    flex flex-col h-full 
    bg-gray-100 dark:bg-[#020617] 
    text-gray-800 dark:text-white 
    transition-colors duration-300
    border-r border-gray-200 dark:border-gray-800
  `;

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                className="fixed top-4 right-4 z-50 p-2 rounded-lg bg-gray-200 dark:bg-slate-800 md:hidden text-2xl text-gray-800 dark:text-white shadow-lg"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
            </button>

            {/* Mobile Logo (Visible when sidebar is closed) */}
            {!isOpen && (
                <div className="fixed top-4 left-4 z-50 md:hidden">
                    <img
                        src="/logo.png?v=2"
                        alt="Logo"
                        className="w-12 h-12 object-contain drop-shadow-lg"
                    />
                </div>
            )}

            {/* Sidebar Container */}
            <aside
                className={`
          fixed top-0 left-0 z-50 h-screen w-64 
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
        `}
            >
                <div className={sidebarClasses}>
                    {/* Profile Section */}
                    <div className="flex flex-col items-center py-8">
                        <div className="relative w-32 h-32 mb-2 flex items-center justify-center group">
                            {/* Animated Gradient Border */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500 via-purple-500 to-blue-500 rounded-full animate-spin-slow"></div>

                            {/* Logo Container */}
                            <div className="relative w-[90%] h-[90%] bg-gray-100 dark:bg-[#020617] rounded-full flex items-center justify-center overflow-hidden">
                                <img
                                    src="/logo.png?v=2"
                                    alt="Ravinder Kumar"
                                    className="w-full h-full object-contain drop-shadow-xl transform hover:scale-110 transition-transform duration-500"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150' }}
                                />
                            </div>
                        </div>
                        <h2 className="text-xl font-bold">Ravinder Kumar</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Frontend Developer</p>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="flex-1 px-4 overflow-y-auto">
                        <ul className="space-y-2">
                            {menuItems.map((item) => (
                                <li key={item.id}>
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) => `
                      flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200
                      ${isActive
                                                ? 'bg-blue-500 text-white shadow-md'
                                                : 'hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300'}
                    `}
                                        onClick={() => setIsOpen(false)} // Close on mobile click
                                    >
                                        <span className="text-xl">{item.icon}</span>
                                        <span className="font-medium">{item.name}</span>
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Theme Toggle (Bottom) */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                        <button
                            onClick={toggleTheme}
                            className={`
                w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg
                transition-all duration-300
                ${theme === 'dark'
                                    ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700'
                                    : 'bg-white text-slate-800 border border-gray-300 hover:bg-gray-100'}
              `}
                        >
                            {theme === 'dark' ? <FaMoon /> : <FaSun />}
                            <span className="font-medium">
                                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                            </span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
};

export default Sidebar;
