import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaDownload, FaPhoneAlt, FaGlobe, FaCertificate, FaUniversity, FaCode, FaLaptopCode, FaCheckCircle } from 'react-icons/fa';

const Resume = () => {
    // Animation Variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const slideInLeft = {
        hidden: { opacity: 0, x: -30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const slideInRight = {
        hidden: { opacity: 0, x: 30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen text-slate-800 dark:text-gray-200 transition-colors duration-300 pb-20 font-sans overflow-x-hidden p-4 md:p-8">

            {/* PAGE HEADER & DOWNLOAD */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 gap-4"
            >
                <div>
                    <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500">
                        My Resume
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Professional Profile & Career Timeline</p>
                </div>
                <a
                    href="/resume.pdf"
                    download
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-cyan-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 dark:hover:bg-cyan-700 transition-all hover:-translate-y-1"
                >
                    <FaDownload /> Download PDF
                </a>
            </motion.div>

            {/* RESUME CONTAINER */}
            <div className="max-w-6xl mx-auto bg-white dark:bg-slate-800 shadow-2xl rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-700">
                <div className="grid md:grid-cols-12 min-h-[800px]">

                    {/* --- LEFT COLUMN (SIDEBAR) --- */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={slideInLeft}
                        className="md:col-span-4 bg-slate-50 dark:bg-slate-900/50 p-8 border-r border-gray-100 dark:border-slate-700"
                    >
                        {/* 1. PROFILE BLOCK */}
                        <div className="text-center mb-10">
                            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl mb-4">
                                <img
                                    src="/profile.jpg"
                                    alt="Ravinder Kumar"
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150' }}
                                />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Ravinder Kumar</h2>
                            <p className="text-blue-600 dark:text-cyan-400 font-bold mb-4">Frontend Developer</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">
                                “Passionate Frontend Developer focused on responsive and modern UI.”
                            </p>
                        </div>

                        {/* 2. CONTACT INFO */}
                        <div className="space-y-6 mb-10">
                            <h3 className="text-lg font-bold uppercase tracking-wider border-b-2 border-blue-200 dark:border-slate-700 pb-2 mb-4 text-gray-800 dark:text-gray-200">
                                Contact Info
                            </h3>
                            <ul className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
                                <li className="flex items-center gap-3 break-all">
                                    <FaEnvelope className="text-blue-500 min-w-[16px]" />
                                    <span>ravinderyadav092007@gmail.com</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <FaMapMarkerAlt className="text-blue-500 min-w-[16px]" />
                                    <span>Sihaii Khurd, Rajasthan</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <FaGithub className="text-blue-500 min-w-[16px]" />
                                    <a href="https://github.com/ravinder-yad" target="_blank" rel="noreferrer" className="hover:text-blue-600 hover:underline">github.com/ravinder-yad</a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <FaLinkedin className="text-blue-500 min-w-[16px]" />
                                    <a href="https://www.linkedin.com/in/ravinder-yadav-809090321/" target="_blank" rel="noreferrer" className="hover:text-blue-600 hover:underline">linkedin.com/in/ravinder-yadav</a>
                                </li>
                            </ul>
                        </div>

                        {/* 3. SKILLS SECTION */}
                        <div className="mb-10">
                            <h3 className="text-lg font-bold uppercase tracking-wider border-b-2 border-blue-200 dark:border-slate-700 pb-2 mb-4 text-gray-800 dark:text-gray-200">
                                Skills
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {/* Frontend */}
                                {['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap'].map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-cyan-300 rounded-full text-xs font-semibold">
                                        {skill}
                                    </span>
                                ))}
                                {/* Other */}
                                {['Responsive Design', 'Git & GitHub', 'Canva (Basic)', 'VS Code'].map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs font-semibold">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* 4. LANGUAGES */}
                        <div className="mb-10">
                            <h3 className="text-lg font-bold uppercase tracking-wider border-b-2 border-blue-200 dark:border-slate-700 pb-2 mb-4 text-gray-800 dark:text-gray-200">
                                Languages
                            </h3>
                            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                <li className="flex justify-between">
                                    <span>Hindi</span>
                                    <span className="text-gray-500">Native</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>English</span>
                                    <span className="text-gray-500">Intermediate</span>
                                </li>
                            </ul>
                        </div>

                        {/* 5. STRENGTHS */}
                        <div>
                            <h3 className="text-lg font-bold uppercase tracking-wider border-b-2 border-blue-200 dark:border-slate-700 pb-2 mb-4 text-gray-800 dark:text-gray-200">
                                Strengths
                            </h3>
                            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                {['Quick Learner', 'Problem Solving', 'Time Management', 'Team Collaboration', 'Consistent Practice'].map((str, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <FaCheckCircle className="text-green-500 text-xs" /> {str}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </motion.div>

                    {/* --- RIGHT COLUMN (MAIN CONTENT) --- */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={slideInRight}
                        className="md:col-span-8 p-8 md:p-12 space-y-10"
                    >

                        {/* 6. ABOUT ME */}
                        <section>
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                <span className="p-2 bg-blue-100 dark:bg-slate-700 rounded-lg text-blue-600 dark:text-cyan-400"><FaLaptopCode /></span>
                                About Me
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                I am a <span className="font-semibold text-gray-900 dark:text-white">BCA student at Manipal University Jaipur</span>, currently in my 3rd semester.
                                I have a strong interest in <span className="font-semibold text-blue-600 dark:text-cyan-400">Frontend Web Development</span> and enjoy building responsive,
                                user-friendly websites using modern technologies like React and Tailwind CSS.
                            </p>
                        </section>

                        <hr className="border-gray-200 dark:border-slate-700" />

                        {/* 7. EXPERIENCE / PRACTICE */}
                        <section>
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                <span className="p-2 bg-purple-100 dark:bg-slate-700 rounded-lg text-purple-600 dark:text-purple-400"><FaCode /></span>
                                Experience & Practice
                            </h2>

                            <div className="relative border-l-2 border-gray-200 dark:border-slate-700 ml-3 pl-16 space-y-12">
                                {/* Item 1 */}
                                <div className="relative">
                                    <span className="absolute -left-[71px] top-1 px-2 py-1 bg-yellow-100 dark:bg-slate-700 text-yellow-700 dark:text-yellow-400 text-xs font-bold rounded-md border border-yellow-200 dark:border-slate-600">Self</span>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Frontend Practice</h3>
                                    <ul className="mt-3 space-y-2 list-disc list-inside text-gray-600 dark:text-gray-300">
                                        <li>Designed responsive web pages using HTML, CSS, and Bootstrap.</li>
                                        <li>Implemented basic interactivity using JavaScript (DOM manipulation).</li>
                                        <li>Focused on clean UI, mobile responsiveness, and performance optimization.</li>
                                    </ul>
                                </div>

                                {/* Item 2 */}
                                <div className="relative">
                                    <span className="absolute -left-[71px] top-1 px-2 py-1 bg-cyan-100 dark:bg-slate-700 text-cyan-700 dark:text-cyan-400 text-xs font-bold rounded-md border border-cyan-200 dark:border-slate-600">React</span>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">React Frontend Practice</h3>
                                    <ul className="mt-3 space-y-2 list-disc list-inside text-gray-600 dark:text-gray-300">
                                        <li>Built basic UI components using React.js and JSX.</li>
                                        <li>Used Tailwind CSS for utility-first styling and rapid development.</li>
                                        <li>Learned component structure, props, state management, and reusable UI concepts.</li>
                                        <li>Actively improving frontend development skills through cloning projects.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <hr className="border-gray-200 dark:border-slate-700" />

                        {/* 9. EDUCATION */}
                        <section>
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                <span className="p-2 bg-green-100 dark:bg-slate-700 rounded-lg text-green-600 dark:text-green-400"><FaUniversity /></span>
                                Education
                            </h2>
                            <div className="bg-gray-50 dark:bg-slate-700/30 p-6 rounded-xl border border-gray-100 dark:border-slate-600">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Bachelor of Computer Applications (BCA)</h3>
                                    <span className="text-sm font-semibold bg-blue-100 dark:bg-slate-600 text-blue-700 dark:text-white px-3 py-1 rounded-full">2024 - Present</span>
                                </div>
                                <p className="text-blue-600 dark:text-cyan-400 font-medium text-lg mb-2">Manipal University Jaipur</p>
                                <p className="text-gray-600 dark:text-gray-300">Currently in 3rd Semester • Focused on Software Development & Web Technologies.</p>
                            </div>
                        </section>

                        <hr className="border-gray-200 dark:border-slate-700" />

                        {/* 11. CERTIFICATIONS */}
                        <section>
                            <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                <span className="p-2 bg-orange-100 dark:bg-slate-700 rounded-lg text-orange-600 dark:text-orange-400"><FaCertificate /></span>
                                Certifications
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {['HTML & CSS Certificate', 'JavaScript Basics', 'React Basics', 'Git & GitHub Essentials'].map((cert, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 border-l-4 border-orange-400 shadow-sm rounded-r-lg">
                                        <FaCertificate className="text-orange-400" />
                                        <span className="font-semibold text-gray-700 dark:text-gray-200">{cert}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </motion.div>

                </div>
            </div>

            {/* 12. CAREER GOAL (CTA) */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-600 dark:to-blue-700 rounded-2xl p-10 md:p-14 text-white shadow-2xl"
            >
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start My Career</h2>
                <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-8">
                    I am looking for an internship or fresher role where I can learn, grow, and contribute to real-world frontend projects.
                </p>
                <a
                    href="/contact"
                    className="inline-block px-10 py-4 bg-white text-blue-600 hover:bg-gray-100 rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-transform"
                >
                    Contact Me
                </a>
            </motion.section>

        </div>
    );
};

export default Resume;
