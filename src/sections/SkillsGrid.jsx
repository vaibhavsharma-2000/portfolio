import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Search, Layers, Brain, Code2, Compass, Languages, Wrench } from 'lucide-react';

const Highlight = ({ children, colorClass = "text-accent-text" }) => (
    <span className={`${colorClass} font-semibold`}>
        {children}
    </span>
);

const SkillCard = ({ title, subtitle, size, color, icon: Icon }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

    // 3D Tilt - subtly rotates based on mouse position relative to center
    // Max 5 degrees as requested
    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-5deg", "5deg"]);

    const handleMouseMove = ({ clientX, clientY }) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        // Calculate mouse position relative to card center (normalized -0.5 to 0.5)
        const mouseXRel = (clientX - rect.left) / width - 0.5;
        const mouseYRel = (clientY - rect.top) / height - 0.5;

        x.set(mouseXRel);
        y.set(mouseYRel);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    // Spotlight Gradient following mouse
    const spotlightLeft = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
    const spotlightTop = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective: 1000,
                rotateX,
                rotateY,
            }}
            className={`${size} relative group rounded-3xl z-0 transform-gpu cursor-default`}
        >
            {/* Surface Container */}
            <div className="absolute inset-0 rounded-3xl bg-surface backdrop-blur-xl border border-border-hairline overflow-hidden shadow-elevation-md">

                {/* Spotlight Effect on Hover */}
                <motion.div
                    style={{
                        background: useMotionTemplate`
                            radial-gradient(
                                300px circle at ${spotlightLeft} ${spotlightTop}, 
                                ${color}, 
                                transparent 80%
                            )
                        `,
                    }}
                    className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500 z-20 pointer-events-none"
                />

                {/* Inner Content */}
                <div className="relative h-full w-full p-8 flex flex-col justify-end z-30">

                    {/* Background Icon - Subtle */}
                    <Icon
                        aria-hidden="true"
                        className="absolute top-8 right-8 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-500 transform group-hover:scale-110 group-hover:-rotate-12 transition-transform"
                        size={120}
                        strokeWidth={1}
                        style={{ color: color }}
                    />

                    {/* Content */}
                    <div className="relative">
                        <motion.h3
                            className="text-3xl font-serif font-bold text-text-primary mb-4 leading-tight tracking-wide"
                        >
                            {title}
                        </motion.h3>
                        <p className="text-text-secondary text-sm font-sans leading-relaxed tracking-wide">
                            {subtitle}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const SkillsGrid = () => {
    const cards = [
        {
            title: "User Research",
            subtitle: <>Methods include <Highlight colorClass="text-accent-text">SUS</Highlight>, <Highlight colorClass="text-accent-text">UEQ</Highlight>, <Highlight colorClass="text-accent-text">JTBD</Highlight>, and deep-dive user interviews to uncover core needs.</>,
            size: "md:col-span-2 md:row-span-2 min-h-[350px]",
            color: "var(--color-accent-text)",
            icon: Search
        },
        {
            title: "UI/UX Design",
            subtitle: <>Crafting systems in <Highlight colorClass="text-status-danger">Figma</Highlight> and building high-fidelity prototypes in <Highlight colorClass="text-status-danger">Framer</Highlight>.</>,
            size: "md:col-span-1 md:row-span-1 min-h-[200px]",
            color: "var(--color-status-danger)",
            icon: Layers
        },
        {
            title: "Front-end",
            subtitle: <>Bringing designs to life with <Highlight colorClass="text-status-info">React</Highlight>, <Highlight colorClass="text-status-info">Tailwind</Highlight>, and <Highlight colorClass="text-status-info">Framer Motion</Highlight>.</>,
            size: "md:col-span-1 md:row-span-2 min-h-[350px]",
            color: "var(--color-status-info)",
            icon: Code2
        },
        {
            title: "Psychology & Data",
            subtitle: <>Analyzing behavior with <Highlight colorClass="text-status-success">SPSS</Highlight> and <Highlight colorClass="text-status-success">Jamovi</Highlight> to back decisions with data.</>,
            size: "md:col-span-1 md:row-span-1 min-h-[200px]",
            color: "var(--color-status-success)",
            icon: Brain
        },
        {
            title: "Strategy",
            subtitle: <>Leading agile workflows using <Highlight colorClass="text-status-info">Jira</Highlight>, Miro, and Notion.</>,
            size: "md:col-span-1 md:row-span-1 min-h-[200px]",
            color: "var(--color-status-info)",
            icon: Compass
        },
        {
            title: "Creative Tools",
            subtitle: <>Proficient in Adobe Creative Suite, Canva, and leveraging Generative AI for rapid ideation.</>,
            size: "md:col-span-2 md:row-span-1 min-h-[200px]",
            color: "var(--color-text-secondary)",
            icon: Wrench
        },
        {
            title: "Languages",
            subtitle: <>Hindi (Native) • <Highlight colorClass="text-accent-text">English (Fluent)</Highlight> • German (B1)</>,
            size: "md:col-span-1 md:row-span-1 min-h-[200px]",
            color: "var(--color-status-warning)",
            icon: Languages
        },
    ];

    return (
        <section className="bg-canvas pb-32 px-6 max-w-7xl mx-auto">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                }}
                className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-auto"
            >
                {cards.map((card, index) => (
                    <SkillCard key={index} {...card} />
                ))}
            </motion.div>
        </section>
    );
};

export default SkillsGrid;