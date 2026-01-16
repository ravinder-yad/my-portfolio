import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="w-full bg-white dark:bg-[#0f172a] border-t border-gray-200 dark:border-slate-800 transition-colors duration-300 mt-20 pt-12 pb-8">
            <div className="max-w-6xl mx-auto px-4 md:px-8">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* 1. BRAND SECTION */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500">
                            Ravinder Kumar
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-xs">
                            Frontend Developer building responsive and user-friendly web interfaces using modern technologies.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="https://github.com/ravinder-yad" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-xl">
                                <FaGithub />
                            </a>
                            <a href="https://www.linkedin.com/in/ravinder-yadav-809090321/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors text-xl">
                                <FaLinkedin />
                            </a>
                            <a href="mailto:ravinderyadav092007@gmail.com" className="text-gray-400 hover:text-red-500 transition-colors text-xl">
                                <FaEnvelope />
                            </a>
                        </div>
                    </div>

                    {/* 2. QUICK LINKS */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link to="/" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">About</Link></li>
                            <li><Link to="/skills" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Skills</Link></li>
                            <li><Link to="/projects" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Projects</Link></li>
                            <li><Link to="/contact" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* 3. CONTACT INFO */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Contact</h3>
                        <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                            <li className="flex items-center gap-3">
                                <span className="p-2 bg-blue-100 dark:bg-slate-800 text-blue-600 dark:text-cyan-400 rounded-full">
                                    <FaEnvelope className="text-xs" />
                                </span>
                                ravinderyadav092007@gmail.com
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="p-2 bg-purple-100 dark:bg-slate-800 text-purple-600 dark:text-purple-400 rounded-full">
                                    <MdLocationOn className="text-xs" />
                                </span>
                                Alwar, Rajasthan, India
                            </li>
                        </ul>
                    </div>
                </div>

                {/* BOTTOM STRIP */}
                <div className="border-t border-gray-100 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center bg-transparent gap-4">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        © 2026 Ravinder Kumar. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        Designed & Built with <FaHeart className="text-red-500" /> by Ravinder
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
