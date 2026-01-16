import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaLaptopCode, FaRocket, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa';
import { SiTailwindcss, SiVite, SiPostman, SiGooglechrome } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const Skills = () => {
    // Animation Variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const progressVariant = {
        hidden: { width: 0 },
        visible: (custom) => ({
            width: `${custom}%`,
            transition: { duration: 1.5, ease: "easeOut" }
        })
    };

    // Data
    const frontendSkills = [
        { name: "HTML5", desc: "Semantic & accessible markup", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", desc: "Responsive layouts & animations", icon: <FaCss3Alt className="text-blue-500" /> },
        { name: "JavaScript", desc: "Logic, DOM, ES6+", icon: <FaJs className="text-yellow-400" /> }
    ];

    const frameworks = [
        { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> }
    ];

    const tools = [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "GitHub", icon: <FaGithub /> },
        { name: "VS Code", icon: <VscVscode /> },
        { name: "DevTools", icon: <SiGooglechrome /> },
        { name: "Postman", icon: <SiPostman /> }
    ];

    const skillLevels = [
        { name: "HTML", level: 90, color: "bg-orange-500" },
        { name: "CSS", level: 85, color: "bg-blue-500" },
        { name: "JavaScript", level: 75, color: "bg-yellow-400" },
        { name: "React", level: 80, color: "bg-cyan-400" },
        { name: "Tailwind", level: 85, color: "bg-teal-400" }
    ];

    const usageList = [
        "Build responsive layouts using HTML & Tailwind CSS",
        "Develop interactive UI using JavaScript & React",
        "Manage code versions with Git & GitHub",
        "Optimize performance and accessibility for better UX"
    ];

    return (
        <div className="min-h-screen text-slate-800 dark:text-gray-200 transition-colors duration-300 pb-20 font-sans overflow-x-hidden">

            {/* 1. HEADER SECTION */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="pt-16 pb-10 text-center px-4"
            >
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500">
                    My Skills
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Technologies I use to build modern, responsive, and user-friendly web applications.
                </p>
            </motion.section>

            <div className="max-w-6xl mx-auto px-6 md:px-12 space-y-20">

                {/* 2. FRONTEND SKILLS (HERO) */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <FaLaptopCode className="text-2xl text-blue-600 dark:text-cyan-400" />
                        <h2 className="text-2xl md:text-3xl font-bold">Core Technologies</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {frontendSkills.map((skill, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ y: -5 }}
                                className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-cyan-500 transition-all group"
                            >
                                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform origin-left">{skill.icon}</div>
                                <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">{skill.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* 3. FRAMEWORKS & LIBRARIES */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <FaReact className="text-2xl text-purple-600 dark:text-purple-400" />
                        <h2 className="text-2xl md:text-3xl font-bold">Frameworks & Libraries</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {frameworks.map((fw, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ scale: 1.02 }}
                                className="flex items-center gap-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700"
                            >
                                <div className="text-5xl">{fw.icon}</div>
                                <div>
                                    <h3 className="text-xl font-bold">{fw.name}</h3>
                                    <span className="text-sm text-blue-600 dark:text-cyan-400 font-medium">Preferred Stack</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* 4. TOOLS & VERSION CONTROL */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <FaGitAlt className="text-2xl text-orange-600 dark:text-orange-400" />
                        <h2 className="text-2xl md:text-3xl font-bold">Tools & Version Control</h2>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        {tools.map((tool, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ y: -5 }}
                                className="flex flex-col items-center justify-center w-28 h-28 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all cursor-default"
                                title={tool.name}
                            >
                                <div className="text-3xl text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors mb-2">
                                    {tool.icon}
                                </div>
                                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{tool.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* 5. SKILL LEVEL VISUALIZATION */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Tech Proficiency</h2>
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-slate-700 max-w-3xl mx-auto">
                        <div className="space-y-6">
                            {skillLevels.map((skill, index) => (
                                <div key={index}>
                                    <div className="flex justify-between mb-2">
                                        <span className="font-bold text-gray-700 dark:text-gray-200">{skill.name}</span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                                        <motion.div
                                            custom={skill.level}
                                            variants={progressVariant}
                                            className={`h-full rounded-full ${skill.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                {/* 6. HOW I USE THESE SKILLS */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="grid md:grid-cols-2 gap-10 items-center bg-blue-50 dark:bg-slate-800/50 p-8 md:p-12 rounded-3xl"
                >
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6">Real-World Application</h2>
                        <ul className="space-y-4">
                            {usageList.map((item, i) => (
                                <motion.li
                                    key={i}
                                    className="flex items-start gap-3"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-600 dark:bg-cyan-400 shrink-0"></span>
                                    <span className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                    <div className="hidden md:flex justify-center">
                        <div className="w-48 h-48 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center shadow-inner relative">
                            <FaRocket className="text-6xl text-blue-500 dark:text-cyan-400 animate-pulse" />
                            <div className="absolute inset-0 border-4 border-dashed border-blue-200 dark:border-slate-600 rounded-full animate-spin-slow"></div>
                        </div>
                    </div>
                </motion.section>

                {/* 7. LEARNING & GROWTH */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-center bg-gradient-to-r from-gray-900 to-slate-800 text-white rounded-2xl p-10 shadow-2xl"
                >
                    <div className="inline-block p-3 bg-white/10 rounded-full mb-4 text-2xl">🌱</div>
                    <h2 className="text-2xl font-bold mb-3">Continuous Learning</h2>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Currently improving my <span className="text-cyan-400 font-semibold">React skills</span> and learning advanced frontend concepts
                        to build scalable and maintainable applications.
                    </p>
                </motion.section>

                {/* 8. CTA SECTION */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-center py-8"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in working together?</h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 mb-8">Let’s build something amazing.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/projects"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 dark:bg-cyan-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 dark:hover:bg-cyan-700 transition-colors shadow-lg"
                        >
                            View Projects
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-gray-800 dark:text-white border-2 border-gray-200 dark:border-slate-600 rounded-full font-bold text-lg hover:border-blue-600 dark:hover:border-cyan-400 transition-colors"
                        >
                            <FaEnvelope /> Contact Me
                        </Link>
                    </div>
                </motion.section>

            </div>
        </div>
    );
};

export default Skills;
