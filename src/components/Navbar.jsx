import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, Home } from 'lucide-react';
import { ActionPill, IconButton } from './ui';
import { CV_VIEW_URL } from './ResumePreviewModal';

const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'ai-process', label: 'AI' },
    { id: 'articles', label: 'Articles' },
    { id: 'contact', label: 'Contact' },
];

const Navbar = ({ onOpenCvPreview }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('home');
    const shouldReduceMotion = useReducedMotion();

    // Refs for mobile menu click-outside
    const menuRef = useRef(null);
    const buttonRef = useRef(null);

    // Scroll Spy Logic — using getBoundingClientRect for reliable detection
    // with sticky/absolute positioned sections
    useEffect(() => {
        const handleScroll = () => {
            const threshold = 200; // how far below the top of viewport to check
            let currentSection = 'home';

            for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
                const section = document.getElementById(NAV_ITEMS[i].id);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= threshold) {
                        currentSection = NAV_ITEMS[i].id;
                        break;
                    }
                }
            }

            setActiveTab(currentSection);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Mobile Menu Click Outside & Escape Key
    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (event) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - 80);
            window.scrollTo({
                top,
                behavior: shouldReduceMotion ? 'auto' : 'smooth',
            });
            setActiveTab(id);
            setIsOpen(false);
        }
    };

    const handleCvPreview = () => {
        setIsOpen(false);
        if (onOpenCvPreview) {
            onOpenCvPreview();
        } else {
            window.open(CV_VIEW_URL, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <>
            <motion.nav
                initial={shouldReduceMotion ? false : { y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                aria-label="Primary Navigation"
                className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-3 py-2 md:px-2 bg-[#1a1812]/80 md:bg-white/5 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.45)] md:shadow-2xl w-fit max-w-[92%]"
            >
                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1 relative">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToSection(item.id)}
                            aria-current={activeTab === item.id ? 'page' : undefined}
                            className={`relative px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full transition-colors duration-300 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${activeTab === item.id ? 'text-brand' : 'text-neutral-400 hover:text-white'}`}
                        >
                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="active-pill"
                                    className="absolute inset-0 bg-white/10 border border-brand/25 rounded-full -z-10 shadow-[0_0_15px_rgba(255,193,7,0.15)]"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{item.label}</span>
                        </button>
                    ))}

                    <motion.button
                        type="button"
                        onClick={handleCvPreview}
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                        className="ml-2 px-5 py-2 bg-brand text-dark text-sm font-sans font-bold rounded-full hover:shadow-[0_0_20px_rgba(255,193,7,0.4)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        aria-label="Preview CV"
                        title="Preview CV"
                    >
                        CV
                    </motion.button>
                </div>

                {/* Mobile Header (44x44px Home + 44px CV Pill + 44x44px Menu Toggle) */}
                <div className="flex md:hidden items-center justify-center gap-3.5">
                    <IconButton
                        onClick={() => scrollToSection('home')}
                        variant="glass"
                        aria-label="Go to home section"
                        className="hover:text-brand"
                    >
                        <Home size={20} aria-hidden="true" />
                    </IconButton>

                    <ActionPill
                        onClick={handleCvPreview}
                        variant="primary"
                        size="lg"
                        motionProps={shouldReduceMotion ? undefined : { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } }}
                        className="px-6 text-sm font-sans font-bold tracking-wide"
                        aria-label="Preview CV"
                        title="Preview CV"
                    >
                        CV
                    </ActionPill>

                    <IconButton
                        ref={buttonRef}
                        onClick={() => setIsOpen(!isOpen)}
                        variant="glass"
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation-menu"
                    >
                        {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                    </IconButton>
                </div>
            </motion.nav>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-navigation-menu"
                        ref={menuRef}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.95 }}
                        className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-40 bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl overflow-hidden md:hidden"
                    >
                        <div className="flex flex-col gap-2">
                            {NAV_ITEMS.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => scrollToSection(item.id)}
                                    className={`p-4 text-center text-lg font-serif rounded-2xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${activeTab === item.id ? 'text-brand bg-white/5' : 'text-white/80 hover:text-white hover:bg-white/5'}`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;