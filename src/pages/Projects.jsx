import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaLaptopCode, FaReact, FaHtml5, FaCss3Alt, FaJs, FaEnvelope } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';

const Projects = () => {
    const [filter, setFilter] = useState('All');

    // REAL PROJECTS DATA
    const allProjects = [
        {
            id: 1,
            title: "Tips G Alwar",
            category: "React",
            featured: true,
            description: "A comprehensive educational and local services portal for Alwar. Features a clean, responsive design to connect students and residents with resources.",
            techStack: [<FaReact className="text-cyan-400" />, <SiTailwindcss className="text-teal-400" />, "Vite"],
            image: "/projects/tips_g_alwar_mockup_1768576604239.png",
            liveLink: "https://tips-g-alwar-frontend-n3wn.vercel.app/",
            githubLink: "https://github.com/ravinder-yad"
        },
        {
            id: 2,
            title: "My Music",
            category: "React",
            featured: true,
            description: "A modern music streaming interface featuring a sleek dark mode, vibrant album art display, and intuitive playback controls.",
            techStack: [<FaReact className="text-cyan-400" />, <FaCss3Alt className="text-blue-500" />, "Audio API"],
            image: "/projects/my_music_mockup_1768576625396.png",
            liveLink: "https://my-music-kohl.vercel.app/",
            githubLink: "https://github.com/ravinder-yad"
        },
        {
            id: 3,
            title: "Cinecharge",
            category: "React",
            featured: true,
            description: "A cinematic movie discovery platform with a Netflix-style UI. Users can browse trending movies, view details, and enjoy a premium dark theme.",
            techStack: [<FaReact className="text-cyan-400" />, "Movie API", <SiTailwindcss className="text-teal-400" />],
            image: "/projects/cinecharge_mockup_1768576646040.png",
            liveLink: "https://cinecharge.vercel.app/",
            githubLink: "https://github.com/ravinder-yad"
        },
        {
            id: 4,
            title: "Electricity App",
            category: "JavaScript",
            featured: false,
            description: "A utility dashboard for managing electricity consumption and bill payments. Features charts for usage tracking and a user-friendly interface.",
            techStack: [<FaJs className="text-yellow-400" />, <FaHtml5 className="text-orange-500" />, "Chart.js"],
            image: "/projects/electricity_app_mockup_1768576669722.png",
            liveLink: "https://electricity-phi.vercel.app/",
            githubLink: "https://github.com/ravinder-yad"
        },
        {
            id: 5,
            title: "Rapido Clone",
            category: "React",
            featured: false,
            description: "A functional clone of the Rapido bike taxi app. Includes map integration, ride booking flow, and a mobile-first responsive design.",
            techStack: [<FaReact className="text-cyan-400" />, "Maps API", <SiTailwindcss className="text-teal-400" />],
            image: "/projects/rapido_clone_mockup_1768576779429.png",
            liveLink: "https://rapido-app-ten.vercel.app/",
            githubLink: "https://github.com/ravinder-yad"
        },
        {
            id: 6,
            title: "Mokshika Water Purifier",
            category: "Landing Page",
            featured: false,
            description: "A clean, trustworthy landing page for a RO Water Purifier brand. Focuses on product showcasing, features, and lead generation.",
            techStack: [<FaHtml5 className="text-orange-500" />, <SiTailwindcss className="text-teal-400" />, "Responsive"],
            image: "/projects/mokshika_water_mockup_1768576823361.png",
            liveLink: "https://mokshika-water-purify-d946.vercel.app/",
            githubLink: "https://github.com/ravinder-yad"
        }
    ];

    const filteredProjects = filter === 'All'
        ? allProjects
        : allProjects.filter(p => p.category === filter || (filter === 'Practice Projects' && p.category === 'Practice Projects'));

    const featuredProjects = allProjects.filter(p => p.featured);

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
                    My Projects
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    A collection of frontend projects showcasing my skills and learning journey.
                </p>
            </motion.div>

            {/* 2. FILTERS */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center gap-3 mb-16"
            >
                {['All', 'HTML / CSS', 'JavaScript', 'React', 'Practice Projects'].map((cat) => (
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

            <div className="max-w-7xl mx-auto space-y-20">

                {/* 3. FEATURED PROJECTS (Show only if Filter is ALL) */}
                {filter === 'All' && (
                    <section>
                        <div className="flex items-center gap-3 mb-8">
                            <span className="p-2 bg-yellow-100 dark:bg-slate-800 rounded-lg text-yellow-600 dark:text-yellow-400 text-xl"><FaLaptopCode /></span>
                            <h2 className="text-2xl md:text-3xl font-bold">Featured Projects</h2>
                        </div>
                        <div className="space-y-12">
                            {featuredProjects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6 }}
                                    className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-slate-700 grid md:grid-cols-2 group hover:shadow-2xl hover:border-blue-300 dark:hover:border-cyan-500 transition-all"
                                >
                                    <div className="overflow-hidden h-64 md:h-auto relative">
                                        <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="p-8 md:p-12 flex flex-col justify-center">
                                        <div className="flex gap-2 mb-4">
                                            {project.techStack.map((tech, i) => (
                                                <span key={i} className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full text-gray-600 dark:text-gray-300">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                        <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{project.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                                            {project.description}
                                        </p>
                                        <div className="flex gap-4">
                                            <a href={project.liveLink} className="flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-cyan-600 text-white rounded-xl font-bold hover:bg-blue-700 dark:hover:bg-cyan-700 transition-colors">
                                                <FaExternalLinkAlt /> Live Demo
                                            </a>
                                            <a href={project.githubLink} className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-white rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors">
                                                <FaGithub /> Code
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 4. ALL PROJECTS GRID */}
                <section>
                    <div className="flex items-center gap-3 mb-8">
                        <span className="p-2 bg-purple-100 dark:bg-slate-800 rounded-lg text-purple-600 dark:text-purple-400 text-xl"><FaGithub /></span>
                        <h2 className="text-2xl md:text-3xl font-bold">
                            {filter === 'All' ? 'More Projects' : `${filter} Projects`}
                        </h2>
                    </div>

                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence>
                            {filteredProjects.filter(p => filter === 'All' ? !p.featured : true).map((project) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    key={project.id}
                                    className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-slate-700 hover:-translate-y-2 hover:shadow-xl transition-all group"
                                >
                                    <div className="h-48 overflow-hidden relative">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                            {project.category}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white line-clamp-1">{project.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.techStack.slice(0, 3).map((tech, i) => (
                                                <span key={i} className="text-xs bg-gray-50 dark:bg-slate-700 px-2 py-1 rounded text-gray-500 dark:text-gray-300">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-slate-700">
                                            <a href={project.githubLink} className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1 text-sm font-semibold">
                                                <FaGithub /> Source
                                            </a>
                                            <a href={project.liveLink} className="text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1 text-sm font-semibold">
                                                View Live <FaExternalLinkAlt className="text-xs" />
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </section>

                {/* 7. LEARNING & OUTCOME */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="bg-gradient-to-br from-blue-50 to-white dark:from-slate-800 dark:to-slate-900 p-8 md:p-12 rounded-3xl border border-blue-100 dark:border-slate-700"
                >
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">What I Learned</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Responsive Design", desc: "Mastered mobile-first layouts using Tailwind CSS." },
                            { title: "React State", desc: "Handling complex data flow with Hooks & Context." },
                            { title: "Clean Code", desc: "Structuring reusable components for scalability." },
                            { title: "Git Workflow", desc: "Version control best practices & collaborative flows." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl shadow-sm">
                                <div className="h-2 w-10 bg-blue-500 dark:bg-cyan-400 rounded-full mb-4"></div>
                                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.section>

                {/* 8. FINAL CTA */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-center py-12"
                >
                    <h2 className="text-3xl font-bold mb-4">Want to see more?</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
                        Check out my GitHub for code snippets, experiments, and open-source contributions.
                    </p>
                    <div className="flex justify-center gap-4">
                        <a href="https://github.com/ravinder-yad" target="_blank" className="flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:opacity-90 transition-opacity">
                            <FaGithub /> GitHub Profile
                        </a>
                        <a href="/contact" className="flex items-center gap-2 px-8 py-4 bg-blue-600 dark:bg-cyan-600 text-white rounded-full font-bold hover:bg-blue-700 dark:hover:bg-cyan-700 transition-colors">
                            <FaEnvelope /> Contact Me
                        </a>
                    </div>
                </motion.section>

            </div>
        </div>
    );
};

export default Projects;
