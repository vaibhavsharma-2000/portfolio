import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Search, Layers, Brain, Code2, Compass, Languages, Wrench } from 'lucide-react';
import FluidCard from '../components/FluidCard';

const BentoCard = ({ title, subtitle, size, color, icon: Icon }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    // 3D Tilt - subtly rotates based on mouse position relative to center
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
    // We convert the normalized x/y back to pixel coords for the gradient
    const spotlightLeft = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
    const spotlightTop = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);
    const spotlightBackground = useMotionTemplate`
        radial-gradient(
            250px circle at ${spotlightLeft} ${spotlightTop}, 
            ${color}, 
            transparent 80%
        )
    `;

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective: 1000,
                rotateX,
                rotateY,
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={`${size} relative group rounded-3xl z-0 flex flex-col min-w-0`}
        >
            {/* Spotlight Border Container — in normal flow so card expands with text */}
            <FluidCard
                className="flex-1 w-full rounded-3xl bg-border-hairline p-[1px]"
                decorative={
                    <motion.div
                        style={{ background: spotlightBackground }}
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                }
            >
                {/* Inner Card Content — clips only decorative icon layer */}
                <FluidCard
                    className="flex-1 w-full bg-surface-elevated/90 backdrop-blur-xl rounded-[23px]"
                    contentClassName="p-6 sm:p-8"
                    decorative={
                        <Icon
                            className="absolute bottom-[-20px] right-[-20px] text-text-primary opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-300 transform -rotate-12"
                            size={200}
                            strokeWidth={1}
                            aria-hidden="true"
                        />
                    }
                >
                    {/* Content aligned to bottom via mt-auto so oversized text grows downward */}
                    <div className="mt-auto min-w-0">
                        <h3 className="text-2xl font-bold text-text-primary mb-2 font-sans break-words">
                            {title}
                        </h3>
                        <p className="text-text-muted text-sm font-sans leading-relaxed break-words">
                            {subtitle}
                        </p>
                    </div>
                </FluidCard>
            </FluidCard>
        </motion.div>
    );
};

const BentoGrid = () => {
    const cards = [
        {
            title: "User Research",
            subtitle: <>SUS, UEQ, <span className="text-text-primary font-medium">JTBD & ODI</span>, User Interviews, <span className="text-text-primary font-medium">A/B Testing, Condens</span></>,
            size: "md:col-span-2 md:row-span-2",
            color: "var(--color-accent-fill)",
            icon: Search
        },
        {
            title: "UI/UX Design",
            subtitle: <><span className="text-text-primary font-medium">Figma</span>, Design Systems, <span className="text-text-primary font-medium">Prototyping</span>, Framer</>,
            size: "md:col-span-1 md:row-span-1",
            color: "var(--color-text-secondary)",
            icon: Layers
        },
        {
            title: "Front-end Development",
            subtitle: <>HTML, CSS, <span className="text-text-primary font-medium">JavaScript</span>, React, Tailwind, Git, GitHub, <span className="text-text-primary font-medium">Skills.md, Cursor, Google Antigravity</span>, Agentic Development</>,
            size: "md:col-span-1 md:row-span-2",
            color: "var(--color-status-info)",
            icon: Code2
        },
        {
            title: "Psychology & Data",
            subtitle: <><span className="text-text-primary font-medium">SPSS</span>, Jamovi, Mixed Methods</>,
            size: "md:col-span-1 md:row-span-1",
            color: "var(--color-accent-text)",
            icon: Brain
        },
        {
            title: "Strategy",
            subtitle: <>Agile, Miro, Mural, Figjam, <span className="text-text-primary font-medium">Jira</span>, Notion</>,
            size: "md:col-span-1 md:row-span-1",
            color: "var(--color-text-primary)",
            icon: Compass
        },
        {
            title: "Tools",
            subtitle: <>MS Office, Google Workspace, Looker Studio, Confluence, Adobe Creative Suite, Canva, Generative AI</>,
            size: "md:col-span-2 md:row-span-1",
            color: "var(--color-text-muted)",
            icon: Wrench
        },
        {
            title: "Languages",
            subtitle: <>Hindi: Mother Tongue<br />English: Fluent<br />German: B1 (Learning)</>,
            size: "md:col-span-1 md:row-span-1",
            color: "var(--color-status-danger)",
            icon: Languages
        },

    ];

    return (
        <section className="bg-canvas pb-24 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(11.25rem,auto)]">
                {cards.map((card, index) => (
                    <BentoCard key={index} {...card} />
                ))}
            </div>
        </section>
    );
};

export default BentoGrid;