import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { FaHtml5, FaCss3Alt, FaReact, FaGithub, FaJs, FaGitAlt, FaGraduationCap, FaLaptopCode, FaPalette, FaRocket, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa';
import { SiTailwindcss, SiVite } from 'react-icons/si';

const SectionHeading = ({ children }) => (
    <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500"
    >
        {children}
    </motion.h2>
);

const Home = () => {
    const [roleText] = useTypewriter({
        words: [
            "Frontend Developer",
            "UI Designer",
            "Responsive Developer",
        ],
        loop: 0, // infinite
        typeSpeed: 40,
        deleteSpeed: 30,
        delaySpeed: 1000,
    });

    const [descText] = useTypewriter({
        words: [
            "I build modern and responsive web interfaces using React and Tailwind CSS.",
            "Passionate about clean UI, smooth UX and performance-focused design.",
            "Currently seeking opportunities as a Frontend Developer.",
        ],
        loop: 0,
        typeSpeed: 30,
        deleteSpeed: 20,
        delaySpeed: 2000,
    });

    return (
        <div className="flex flex-col gap-20 md:gap-32 pb-20 overflow-hidden">

            {/* 1. HERO SECTION */}
            <section className="min-h-[90vh] flex flex-col-reverse md:flex-row items-center justify-between px-4 md:px-12 pt-10 md:pt-0 font-sans">
                <div className="flex-1 text-center md:text-left space-y-8 z-10 mt-8 md:mt-0">
                    <div>
                        <p className="text-2xl md:text-3xl font-semibold text-blue-600 dark:text-cyan-400 mb-4 tracking-wide">
                            Hi, I am Ravinder Kumar
                        </p>

                        {/* Double Typing Effect Container */}
                        <div className="min-h-[160px] md:min-h-[220px] flex flex-col justify-center md:justify-start">
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6 tracking-tight">
                                {roleText}
                                <span className="text-blue-600 dark:text-cyan-400">
                                    <Cursor cursorStyle="|" />
                                </span>
                            </h1>

                            <p className="text-lg md:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed font-light min-h-[3em] max-w-2xl mx-auto md:mx-0">
                                {descText}
                            </p>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start pt-8"
                    >
                        <Link
                            to="/projects"
                            className="group relative px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl hover:shadow-blue-500/40 transition-all transform hover:-translate-y-1 overflow-hidden"
                        >
                            <div className="absolute inset-0 w-full h-full bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                            <span className="relative z-10">View My Projects</span>
                        </Link>
                        <a
                            href="/resume.pdf"
                            download
                            className="px-10 py-5 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-cyan-400 text-gray-700 dark:text-white rounded-2xl font-bold text-xl transition-all hover:bg-gray-50 dark:hover:bg-slate-800 flex items-center justify-center gap-3"
                        >
                            <FaGraduationCap className="text-2xl" /> Download Resume
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="flex-1 flex justify-center md:justify-end relative perspective-1000"
                >
                    {/* Abstract Background Elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[700px] md:h-[700px] bg-gradient-to-tr from-blue-400/20 to-purple-400/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>

                    {/* Premium Profile Card Container */}
                    <motion.div
                        whileHover={{ rotateY: 5, rotateX: 5 }}
                        className="relative w-80 h-96 md:w-[500px] md:h-[600px] bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-[3rem] p-4 border border-white/20 shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-[3rem] -z-10"></div>
                        <img
                            src="/profile.jpg"
                            alt="Ravinder Kumar"
                            className="w-full h-full object-cover rounded-[2.5rem] shadow-inner"
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/500' }}
                        />

                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 dark:border-slate-700"
                        >
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                            <span className="font-bold text-gray-700 dark:text-white">Open to Work</span>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </section>

            {/* 2. TECH STACK (Moved Up) */}
            <section className="px-4 text-center">
                <p className="text-gray-500 dark:text-gray-400 uppercase tracking-widest font-bold mb-8">Powering Apps With</p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-14 opacity-80 hover:opacity-100 transition-opacity duration-300">
                    {[FaHtml5, FaCss3Alt, FaJs, FaReact, SiTailwindcss, SiVite, FaGitAlt, FaGithub].map((Icon, i) => (
                        <Icon key={i} className="text-4xl md:text-5xl text-gray-400 hover:text-blue-500 dark:hover:text-cyan-400 transition-colors" />
                    ))}
                </div>
            </section>

            {/* 3. QUICK INTRO & EDUCATION */}
            <section className="px-4 md:px-12 grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-white dark:bg-[#1e293b] p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700"
                >
                    <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Quick Intro</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                        I am a <span className="font-bold text-blue-600 dark:text-cyan-400">BCA student at Manipal University Jaipur</span>,
                        passionate about modern web development. I bridge the gap between design and
                        engineering to create responsive, interactive, and performant web experiences.
                    </p>
                    <Link to="/about" className="text-blue-600 dark:text-cyan-400 font-bold hover:underline">Read More About Me →</Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l-4 border-blue-200 dark:border-slate-700 space-y-8"
                >
                    <div className="relative">
                        <div className="absolute -left-[42px] top-1 w-5 h-5 bg-blue-600 rounded-full border-4 border-white dark:border-[#0f172a]"></div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Bachelor of Computer Applications</h3>
                        <p className="text-blue-600 dark:text-cyan-400 font-medium">Manipal University Jaipur</p>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">Focused on Software Development, Algorithms & Frontend Technologies.</p>
                    </div>
                    <div className="relative opacity-70">
                        <div className="absolute -left-[42px] top-1 w-5 h-5 bg-gray-400 rounded-full border-4 border-white dark:border-[#0f172a]"></div>
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Frontend Development</h3>
                        <p className="text-gray-500 mt-1">Self-Taught & Projects</p>
                    </div>
                </motion.div>
            </section>

            {/* 4. WHAT I DO (Services) */}
            <section className="px-4 md:px-12 max-w-7xl mx-auto w-full">
                <SectionHeading>What I Do</SectionHeading>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Responsive Design", icon: <FaLaptopCode />, desc: "Layouts that work perfectly on any device, from mobile to desktop." },
                        { title: "Frontend Development", icon: <FaReact />, desc: "Building scalable SPAs using React.js and modern JavaScript." },
                        { title: "UI/UX Implementation", icon: <FaPalette />, desc: " translating designs into pixel-perfect, interactive code." }
                    ].map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="p-8 bg-gray-50 dark:bg-[#1e293b]/50 rounded-2xl border border-gray-200 dark:border-slate-700 hover:border-blue-500 transition-colors group"
                        >
                            <div className="text-4xl text-blue-600 dark:text-cyan-400 mb-6 group-hover:scale-110 transition-transform origin-left">{service.icon}</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{service.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 5. FEATURED PROJECTS */}
            <section className="px-4 md:px-12 max-w-7xl mx-auto w-full">
                <SectionHeading>Featured Projects</SectionHeading>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Placeholder Projects - Replace with actual data later */}
                    {[
                        {
                            title: "Tips G Alwar",
                            desc: "A comprehensive educational and local services portal connecting students with resources.",
                            image: "/projects/tips_g_alwar_mockup_1768576604239.png",
                            live: "https://tips-g-alwar-frontend-n3wn.vercel.app/",
                            github: "https://github.com/ravinder-yad"
                        },
                        {
                            title: "My Music",
                            desc: "Modern music streaming interface with dark mode and smooth audio playback controls.",
                            image: "/projects/my_music_mockup_1768576625396.png",
                            live: "https://my-music-kohl.vercel.app/",
                            github: "https://github.com/ravinder-yad"
                        },
                        {
                            title: "Cinecharge",
                            desc: "Cinematic movie discovery platform featuring trending shows and a Netflix-style UI.",
                            image: "/projects/cinecharge_mockup_1768576646040.png",
                            live: "https://cinecharge.vercel.app/",
                            github: "https://github.com/ravinder-yad"
                        }
                    ].map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white dark:bg-[#1e293b] rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl transition-shadow group"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{project.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{project.desc}</p>
                                <div className="flex gap-4">
                                    <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"><FaExternalLinkAlt /> Live Demo</a>
                                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:underline"><FaGithub /> GitHub</a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Link to="/projects" className="inline-block px-8 py-3 rounded-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">View All Projects</Link>
                </div>
            </section>

            {/* 6. WHY HIRE ME */}
            <section className="px-4 md:px-12 bg-blue-50 dark:bg-slate-800/50 py-20">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">Why Hire Me?</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        I bring a blend of creative design thinking and strong engineering principles.
                        I am fast, reliable, and committed to delivering high-quality code.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                        {[
                            { label: "Fast Learner", icon: "🚀" },
                            { label: "Clean Code", icon: "💎" },
                            { label: "Team Player", icon: "🤝" },
                            { label: "Problem Solver", icon: "🧩" }
                        ].map((trait, i) => (
                            <div key={i} className="p-4 bg-white dark:bg-[#0f172a] rounded-xl shadow-sm">
                                <div className="text-4xl mb-2">{trait.icon}</div>
                                <div className="font-bold text-gray-800 dark:text-gray-200">{trait.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. CONTACT CTA */}
            <section className="px-4 md:px-12 mb-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-600 dark:to-purple-700 rounded-3xl p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-black opacity-10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Have a Project or Opportunity?</h2>
                    <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 relative z-10">
                        Currently seeking opportunities as a Frontend Developer.
                        Let's build something amazing together.
                    </p>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all shadow-lg relative z-10"
                    >
                        <FaEnvelope /> Contact Me
                    </Link>
                </motion.div>
            </section>

        </div>
    );
};

export default Home;
