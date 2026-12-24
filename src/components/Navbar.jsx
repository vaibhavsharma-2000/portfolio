import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, Home } from 'lucide-react';
import { ActionPill, IconButton } from './ui';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('home');

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'experience', label: 'Experience' },
        { id: 'work', label: 'Work' },
        { id: 'skills', label: 'Skills' },
        { id: 'ai-process', label: 'AI' },
        { id: 'articles', label: 'Articles' },
        { id: 'contact', label: 'Contact' },
    ];

    // Refs for mobile menu click-outside
    const menuRef = useRef(null);
    const buttonRef = useRef(null);

    // Scroll Spy Logic — using getBoundingClientRect for reliable detection
    // with sticky/absolute positioned sections
    useEffect(() => {
        const handleScroll = () => {
            const threshold = 200; // how far below the top of viewport to check
            let currentSection = 'home';

            for (let i = navItems.length - 1; i >= 0; i--) {
                const section = document.getElementById(navItems[i].id);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= threshold) {
                        currentSection = navItems[i].id;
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
            window.scrollTo({
                top: element.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
            setActiveTab(id);
            setIsOpen(false);
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                aria-label="Primary Navigation"
                className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-3 py-2 md:px-2 bg-surface-elevated/95 backdrop-blur-xl border border-border-hairline rounded-full shadow-elevation-md w-fit max-w-[92%]"
            >
                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1 relative">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToSection(item.id)}
                            className={`relative px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full transition-colors duration-300 z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${activeTab === item.id ? 'text-accent-text' : 'text-text-muted hover:text-text-primary'}`}
                        >
                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="active-pill"
                                    className="absolute inset-0 bg-accent-surface border border-accent-border rounded-full -z-10"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{item.label}</span>
                        </button>
                    ))}

                    <motion.a
                        href="https://drive.google.com/uc?export=download&id=12n5l42mpqFmr74iw_JX_Sy4fkp2iIoSt"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        className="ml-2 px-5 py-2 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill text-sm font-sans font-bold rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        aria-label="Download CV as PDF"
                        title="Download CV"
                    >
                        CV
                    </motion.a>
                </div>

                {/* Mobile Header (44x44px Home + 44px CV Pill + 44x44px Menu Toggle) */}
                <div className="flex md:hidden items-center justify-center gap-3.5">
                    <IconButton
                        onClick={() => scrollToSection('home')}
                        variant="glass"
                        aria-label="Go to home section"
                        className="text-text-primary hover:text-accent-text transition-colors"
                    >
                        <Home size={20} aria-hidden="true" />
                    </IconButton>

                    <ActionPill
                        href="https://drive.google.com/uc?export=download&id=12n5l42mpqFmr74iw_JX_Sy4fkp2iIoSt"
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="lg"
                        motionProps={{ whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } }}
                        className="px-6 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill text-sm font-sans font-bold tracking-wide"
                        aria-label="Download CV as PDF"
                        title="Download CV"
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
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-40 bg-surface-elevated/95 backdrop-blur-2xl border border-border-hairline rounded-3xl p-6 shadow-elevation-lg overflow-hidden md:hidden"
                    >
                        <div className="flex flex-col gap-2">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => scrollToSection(item.id)}
                                    className={`p-4 text-center text-lg font-serif rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${activeTab === item.id ? 'text-accent-text bg-accent-surface border border-accent-border' : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'}`}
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