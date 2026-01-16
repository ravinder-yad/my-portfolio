import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaLaptopCode, FaRocket, FaEnvelope, FaFileDownload, FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiTailwindcss, SiVite } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const About = () => {
    // Animation Variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const slideLeft = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const slideRight = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } }
    };

    const scaleUp = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const toolItem = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
    };

    return (
        <div className="min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-300 pb-20 font-sans overflow-x-hidden">

            {/* 1. HEADER SECTION */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="pt-16 pb-12 px-6 md:px-12 text-center"
            >
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500">
                    About Me
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-medium">
                    Get to know more about my journey, skills and passion for frontend development.
                </p>
            </motion.section>

            <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">

                {/* 2. PROFILE + STORY SECTION */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={slideLeft}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-20 -z-10"></div>
                        <img
                            src="/profile.jpg"
                            alt="Ravinder Kumar"
                            className="w-full h-auto rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x800' }}
                        />
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={slideRight}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
                            Hello! I’m <span className="text-blue-600 dark:text-cyan-400">Ravinder Kumar</span>
                        </h2>
                        <p className="text-lg leading-relaxed text-gray-600 dark:text-slate-300">
                            I am a passionate <span className="font-semibold text-gray-900 dark:text-white">Frontend Developer</span> and a BCA student at Manipal University Jaipur.
                            Currently, I am focused on building modern web applications that solve real-world problems.
                        </p>
                        <p className="text-lg leading-relaxed text-gray-600 dark:text-slate-300">
                            I enjoy building clean, responsive, and user-friendly web interfaces using modern frontend technologies.
                            My journey is driven by a curiosity to learn and a commitment to writing high-quality code.
                        </p>
                    </motion.div>
                </div>

                {/* 3. PROFESSIONAL SUMMARY CARD */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scaleUp}
                    className="bg-white dark:bg-slate-800/60 p-8 md:p-10 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-xl relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10 transition-all group-hover:bg-cyan-500/20"></div>
                    <div className="flex gap-6 items-start">
                        <div className="p-4 bg-blue-100 dark:bg-slate-700 rounded-xl text-blue-600 dark:text-cyan-400 text-3xl">
                            <FaLaptopCode />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">What I Do</h3>
                            <p className="text-lg text-gray-600 dark:text-slate-300 leading-relaxed">
                                I specialize in frontend development with a strong foundation in <span className="font-bold text-slate-700 dark:text-slate-200">HTML, CSS, JavaScript, and React</span>.
                                I focus on writing clean code and creating responsive designs that work seamlessly across all devices.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* 4. SKILLS SNAPSHOT */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="space-y-8"
                >
                    <h2 className="text-3xl font-bold text-center">Core Competencies</h2>
                    <div className="space-y-6">
                        {[
                            { name: "Frontend Development", pct: 90, color: "bg-blue-500" },
                            { name: "React.js & Ecosystem", pct: 85, color: "bg-cyan-400" },
                            { name: "UI/UX Implementation", pct: 80, color: "bg-purple-500" }
                        ].map((skill, i) => (
                            <motion.div key={i} variants={fadeInUp}>
                                <div className="flex justify-between mb-2 font-medium">
                                    <span>{skill.name}</span>
                                    <span>{skill.pct}%</span>
                                </div>
                                <div className="h-3 w-full bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.pct}%` }}
                                        transition={{ duration: 1.2, ease: "easeOut" }}
                                        className={`h-full ${skill.color}`}
                                    ></motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* 5. EDUCATION TIMELINE */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    <h2 className="text-3xl font-bold text-center mb-10 flex items-center justify-center gap-3">
                        <FaGraduationCap className="text-blue-600 dark:text-cyan-400" /> Education
                    </h2>
                    <div className="max-w-3xl mx-auto relative border-l-4 border-blue-200 dark:border-slate-700 ml-4 md:ml-0 pl-8 space-y-12">
                        <div className="relative group">
                            <div className="absolute -left-[42px] top-1 w-5 h-5 bg-blue-600 rounded-full border-4 border-white dark:border-[#0f172a] shadow-lg"></div>
                            <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-xl hover:shadow-md transition-shadow">
                                <span className="text-sm font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-wider">Present</span>
                                <h3 className="text-2xl font-bold mt-1 text-gray-800 dark:text-white">Bachelor of Computer Applications (BCA)</h3>
                                <p className="text-gray-500 dark:text-gray-400 font-medium">Manipal University Jaipur</p>
                                <p className="mt-4 text-gray-600 dark:text-gray-300">
                                    Focused on Software Development, Algorithms, and Modern Web Technologies.
                                    Building a solid foundation in computer science principles alongside practical project work.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* 6. TOOLS & TECHNOLOGIES GRID */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    <h2 className="text-3xl font-bold text-center mb-10">Tech Stack</h2>
                    <div className="flex flex-wrap justify-center gap-6">
                        {[
                            { icon: <FaHtml5 />, name: "HTML5" },
                            { icon: <FaCss3Alt />, name: "CSS3" },
                            { icon: <FaJs />, name: "JavaScript" },
                            { icon: <FaReact />, name: "React" },
                            { icon: <SiTailwindcss />, name: "Tailwind" },
                            { icon: <FaGitAlt />, name: "Git" },
                            { icon: <FaGithub />, name: "GitHub" },
                            { icon: <VscVscode />, name: "VS Code" },
                        ].map((tool, index) => (
                            <motion.div
                                key={index}
                                variants={toolItem}
                                whileHover={{ y: -5, rotate: 3 }}
                                className="flex flex-col items-center justify-center w-28 h-28 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400 transition-colors"
                            >
                                <div className="text-4xl text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors mb-2">
                                    {tool.icon}
                                </div>
                                <span className="text-sm font-medium">{tool.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* 7. WHY FRONTEND DEVELOPER? */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="bg-gradient-to-r from-slate-50 to-gray-100 dark:from-slate-800 dark:to-slate-900 p-8 md:p-12 rounded-3xl text-center relative overflow-hidden"
                >
                    <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                        <div className="inline-block p-4 bg-white dark:bg-slate-700 rounded-full text-3xl text-yellow-500 shadow-md mb-2">
                            🌟
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Why Frontend Development?</h2>
                        <p className="text-xl italic text-gray-600 dark:text-slate-300">
                            "I love frontend development because it allows me to combine creativity with logic.
                            Creating interfaces that users enjoy interacting with motivates me to improve every day."
                        </p>
                    </div>

                    {/* Background Decor */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl"></div>
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl"></div>
                </motion.div>

                {/* 8. CAREER GOAL + CTA */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scaleUp}
                    className="text-center space-y-8 py-10"
                >
                    <h2 className="text-3xl md:text-4xl font-bold">Ready to make an impact</h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Currently seeking opportunities as a Frontend Developer where I can apply my skills,
                        learn from professionals, and grow in my career.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6 pt-4">
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-2 px-8 py-4 bg-blue-600 dark:bg-cyan-600 text-white rounded-full font-bold text-lg shadow-lg hover:bg-blue-700 dark:hover:bg-cyan-700 transition-colors"
                        >
                            <FaEnvelope /> Contact Me
                        </motion.a>

                        <motion.a
                            href="/resume.pdf"
                            download
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-gray-800 dark:text-white border-2 border-gray-200 dark:border-slate-600 rounded-full font-bold text-lg hover:border-blue-600 dark:hover:border-cyan-400 transition-colors"
                        >
                            <FaFileDownload /> View Resume
                        </motion.a>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default About;
