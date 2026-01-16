import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaBriefcase, FaPaperPlane, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
    // Animations
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message functionality coming soon! Implementation pending backend integration.");
    };

    return (
        <div className="min-h-screen text-slate-800 dark:text-gray-200 transition-colors duration-300 pb-20 font-sans overflow-x-hidden p-4 md:p-8">

            {/* 1. HEADER */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="text-center mb-16 pt-8"
            >
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500">
                    Contact Me
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Let’s connect and discuss opportunities or projects.
                </p>
            </motion.div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20">

                {/* LEFT COLUMN: INFO CARDS & SOCIALS */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Get in Touch</h2>

                    {/* INFO CARDS */}
                    <div className="space-y-6">
                        {/* Email Card */}
                        <div className="flex items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 hover:-translate-y-1 transition-transform">
                            <div className="p-3 bg-blue-100 dark:bg-slate-700 text-blue-600 dark:text-cyan-400 rounded-full text-xl">
                                <FaEnvelope />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">Email</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm break-all">ravinderyadav092007@gmail.com</p>
                            </div>
                        </div>

                        {/* Location Card */}
                        <div className="flex items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 hover:-translate-y-1 transition-transform">
                            <div className="p-3 bg-purple-100 dark:bg-slate-700 text-purple-600 dark:text-purple-400 rounded-full text-xl">
                                <FaMapMarkerAlt />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">Location</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">Sihaii Khurd, Mundawar, Alwar, Rajasthan</p>
                            </div>
                        </div>

                        {/* Availability Card */}
                        <div className="flex items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 hover:-translate-y-1 transition-transform">
                            <div className="p-3 bg-green-100 dark:bg-slate-700 text-green-600 dark:text-green-400 rounded-full text-xl">
                                <FaBriefcase />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">Availability</h3>
                                <p className="text-green-600 dark:text-green-400 text-sm font-semibold">Open for Internship / Fresher Role</p>
                            </div>
                        </div>
                    </div>

                    {/* SOCIAL LINKS */}
                    <div className="pt-8">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Follow Me</h3>
                        <div className="flex gap-4">
                            {[
                                { icon: <FaGithub />, link: "https://github.com/ravinder-yad", color: "hover:bg-gray-800 dark:hover:bg-white dark:hover:text-black" },
                                { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/ravinder-yadav-809090321/", color: "hover:bg-blue-600" },
                                { icon: <FaTwitter />, link: "https://twitter.com", color: "hover:bg-sky-500" }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 shadow-md transition-all text-xl ${social.color} hover:text-white`}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* RIGHT COLUMN: CONTACT FORM */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700"
                >
                    <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Send a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Subject</label>
                            <input
                                type="text"
                                placeholder="Project Inquiry / Job Opportunity"
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Message</label>
                            <textarea
                                rows="5"
                                placeholder="Your message here..."
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white resize-none"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                        >
                            <FaPaperPlane /> Send Message
                        </button>
                    </form>
                </motion.div>

            </div>

            {/* 6. CTA SECTION */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="text-center py-20 mt-12"
            >
                <div className="inline-block p-1 px-3 rounded-full bg-blue-100 dark:bg-slate-800 text-blue-600 dark:text-cyan-400 text-sm font-bold mb-4">
                    Based in India • Available Remotely
                </div>
                <h2 className="text-3xl font-bold mb-4">Have a question or opportunity?</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-lg mx-auto">
                    Feel free to reach out — I’d love to connect and help you build your next project.
                </p>
                <a
                    href="mailto:ravinderyadav092007@gmail.com"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:opacity-90 transition-opacity"
                >
                    <FaEnvelope /> Email Me Directly
                </a>
            </motion.section>

        </div>
    );
};

export default Contact;
