import { motion as Motion } from 'framer-motion';

export function ThemeImage({
    darkSrc,
    lightSrc,
    darkAlt,
    lightAlt,
    isDarkMode,
    className = '',
    transition = { duration: 0.5 },
}) {
    return (
        <>
            <Motion.img
                src={darkSrc}
                alt={isDarkMode ? darkAlt : ''}
                aria-hidden={isDarkMode ? undefined : true}
                className={className}
                initial={false}
                animate={{ opacity: isDarkMode ? 1 : 0 }}
                transition={transition}
            />
            <Motion.img
                src={lightSrc}
                alt={!isDarkMode ? lightAlt : ''}
                aria-hidden={!isDarkMode ? undefined : true}
                className={className}
                initial={false}
                animate={{ opacity: isDarkMode ? 0 : 1 }}
                transition={transition}
            />
        </>
    );
}
