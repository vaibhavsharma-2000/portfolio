import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const MotionLink = motion.create(Link);

/**
 * Single semantic React Router Link with Framer Motion styling,
 * replacing nested <Link><motion.button /></Link> patterns.
 */
export function BackToWorkLink({ to = '/#work', label = 'Back to Work', className = '' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="fixed top-8 left-8 z-50"
        >
            <MotionLink
                to={to}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] ${className}`}
            >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span className="text-sm font-bold tracking-widest uppercase">{label}</span>
            </MotionLink>
        </motion.div>
    );
}

export default BackToWorkLink;
