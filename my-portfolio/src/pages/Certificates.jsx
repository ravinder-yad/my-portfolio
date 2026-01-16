import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaAward, FaReact, FaJs, FaHtml5, FaEnvelope, FaLaptopCode, FaCheckCircle } from 'react-icons/fa';

const Certificates = () => {
    const [filter, setFilter] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);

    // DUMMY CERTIFICATE DATA
    const allCertificates = [
        {
            id: 1,
            title: "Problem Solving (500 Difficulty)",
            issuer: "CodeChef",
            year: "2026",
            category: "JavaScript",
            featured: true,
            icon: <FaJs className="text-yellow-400" />,
            image: "/certificates/codechef-500.jpg",
            description: "Successfully completed practice problems with a 500 difficulty rating, demonstrating strong logic building and problem-solving skills.",
            link: "#"
        },
        {
            id: 2,
            title: "Git & GitHub Mastery",
            issuer: "CodeChef",
            year: "2026",
            category: "Tools",
            featured: true,
            icon: <FaLaptopCode className="text-gray-400" />,
            image: "/certificates/codechef-git.jpg",
            description: "Completed comprehensive training on Version Control, covering branching strategies, pull requests, and collaborative workflows.",
            link: "#"
        },
        {
            id: 3,
            title: "React.js Essentials",
            issuer: "Udemy",
            year: "2024",
            category: "React",
            featured: false,
            icon: <FaReact className="text-cyan-400" />,
            description: "Deep dive into React hooks, state management, component lifecycle, and building SPA applications.",
            link: "#"
        },
        {
            id: 4,
            title: "Frontend Web Development",
            issuer: "Coursera",
            year: "2024",
            category: "Frontend",
            featured: false,
            icon: <FaHtml5 className="text-orange-500" />,
            description: "Comprehensive course covering HTML5, CSS3, accessibility, and responsive design principles.",
            link: "#"
        },
        {
            id: 5,
            title: "Modern CSS & Tailwind",
            issuer: "YouTube (Self-Paced)",
            year: "2024",
            category: "Frontend",
            featured: false,
            icon: <FaAward className="text-blue-500" />,
            description: "Advanced layout techniques using Flexbox, Grid, and utility-first styling with Tailwind CSS.",
            link: "#"
        }
    ];

    const filteredCertificates = filter === 'All'
        ? allCertificates
        : allCertificates.filter(c => c.category === filter);

    const featuredCertificates = allCertificates.filter(c => c.featured);

    // Animations
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen text-slate-800 dark:text-gray-200 transition-colors duration-300 pb-20 font-sans overflow-x-hidden p-4 md:p-8">

            {/* 1. HEADER */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="text-center mb-12 pt-8"
            >
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500">
                    My Certificates
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Certifications that validate my frontend development learning journey.
                </p>
            </motion.div>

            {/* 2. CATEGORIES */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center gap-3 mb-16"
            >
                {['All', 'Frontend', 'JavaScript', 'React', 'Tools'].map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-full font-bold text-sm md:text-base transition-all ${filter === cat
                            ? 'bg-blue-600 dark:bg-cyan-600 text-white shadow-lg scale-105'
                            : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </motion.div>

            <div className="max-w-6xl mx-auto space-y-20">

                {/* 3. FEATURED CERTIFICATES (Show only if Filter is ALL) */}
                {filter === 'All' && (
                    <section>
                        <div className="flex items-center gap-3 mb-8">
                            <span className="p-2 bg-yellow-100 dark:bg-slate-800 rounded-lg text-yellow-600 dark:text-yellow-400 text-xl"><FaAward /></span>
                            <h2 className="text-2xl md:text-3xl font-bold">Featured Certifications</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            {featuredCertificates.map((cert, index) => (
                                <motion.div
                                    key={cert.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ y: -5 }}
                                    className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl border-l-8 border-blue-500 dark:border-cyan-500 relative overflow-hidden group"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 dark:bg-cyan-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                                    {cert.image ? (
                                        <div
                                            className="mb-6 relative cursor-pointer"
                                            onClick={() => setSelectedImage(cert.image)}
                                        >
                                            <img src={cert.image} alt={cert.title} className="w-full h-48 object-cover rounded-xl shadow-sm hover:opacity-95 transition-opacity" />
                                            <span className="absolute top-2 right-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-blue-700 dark:text-cyan-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                                                {cert.issuer}
                                            </span>
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                                                <span className="bg-white/90 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">View Full</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="text-5xl">{cert.icon}</div>
                                            <span className="bg-blue-100 dark:bg-slate-700 text-blue-700 dark:text-cyan-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                                {cert.issuer}
                                            </span>
                                        </div>
                                    )}
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">{cert.title}</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{cert.year}</p>
                                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                        {cert.description}
                                    </p>
                                    <a
                                        href={cert.link}
                                        className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-bold hover:underline"
                                    >
                                        View Certificate <FaExternalLinkAlt className="text-xs" />
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 4. CERTIFICATES GRID */}
                <section>
                    <div className="flex items-center gap-3 mb-8">
                        <span className="p-2 bg-purple-100 dark:bg-slate-800 rounded-lg text-purple-600 dark:text-purple-400 text-xl"><FaCertificate /></span>
                        <h2 className="text-2xl md:text-3xl font-bold">
                            {filter === 'All' ? 'All Certificates' : `${filter} Certificates`}
                        </h2>
                    </div>

                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        <AnimatePresence>
                            {filteredCertificates.filter(c => filter === 'All' ? !c.featured : true).map((cert) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    key={cert.id}
                                    whileHover={{ y: -5 }}
                                    className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-all"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="text-4xl text-gray-300 dark:text-slate-600">{cert.icon}</div>
                                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-slate-600 px-2 py-1 rounded">
                                            {cert.year}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold mb-1 text-gray-900 dark:text-white line-clamp-2">{cert.title}</h3>
                                    <p className="text-sm text-blue-600 dark:text-cyan-400 font-medium mb-3">{cert.issuer}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{cert.description}</p>
                                    <a href={cert.link} className="text-sm font-bold flex items-center gap-1 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                                        Verify <FaExternalLinkAlt className="text-[10px]" />
                                    </a>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </section>

                {/* 7. LEARNING SUMMARY */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900 p-8 md:p-12 rounded-3xl text-center"
                >
                    <div className="inline-block p-4 bg-white dark:bg-slate-700 rounded-full text-blue-500 dark:text-cyan-400 text-3xl mb-4 shadow-sm">
                        <FaCheckCircle />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">My Learning Philosophy</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto italic">
                        "These certifications helped me strengthen my frontend fundamentals,
                        improve my coding practices, and gain confidence in modern web technologies.
                        I believe in continuous learning to stay updated with the ever-evolving tech landscape."
                    </p>
                </motion.section>

                {/* 10. CTA */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-center py-8"
                >
                    <h2 className="text-3xl font-bold mb-4">Let’s grow and build together!</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-8">
                        I am always open to discussing new technologies and opportunities.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 dark:bg-cyan-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 dark:hover:bg-cyan-700 transition-colors shadow-lg"
                        >
                            <FaEnvelope /> Contact Me
                        </a>
                        <a
                            href="/projects"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-gray-800 dark:text-white border-2 border-gray-200 dark:border-slate-600 rounded-full font-bold text-lg hover:border-blue-600 dark:hover:border-cyan-400 transition-colors"
                        >
                            <FaLaptopCode /> View Projects
                        </a>
                    </div>
                </motion.section>

            </div>

            {/* MODAL */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 cursor-pointer"
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-xl bg-white dark:bg-slate-800 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-colors z-10"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <img src={selectedImage} alt="Certificate Preview" className="w-full h-full object-contain bg-gray-100 dark:bg-slate-900" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default Certificates;
