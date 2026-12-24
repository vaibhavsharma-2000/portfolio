import { motion as Motion } from 'framer-motion';

export function ThemeImage({
    darkSrc,
    lightSrc,
    darkAlt,
    lightAlt,
    darkWidth,
    darkHeight,
    lightWidth,
    lightHeight,
    isDarkMode,
    hasLoadedLightMode = true,
    loading = 'lazy',
    decoding = 'async',
    className = '',
    transition = { duration: 0.5 },
}) {
    return (
        <>
            <Motion.img
                src={darkSrc}
                alt={isDarkMode ? darkAlt : ''}
                aria-hidden={isDarkMode ? undefined : true}
                width={darkWidth}
                height={darkHeight}
                loading={loading}
                decoding={decoding}
                className={className}
                initial={false}
                animate={{ opacity: isDarkMode ? 1 : 0 }}
                transition={transition}
            />
            {hasLoadedLightMode && (
                <Motion.img
                    src={lightSrc}
                    alt={!isDarkMode ? lightAlt : ''}
                    aria-hidden={!isDarkMode ? undefined : true}
                    width={lightWidth}
                    height={lightHeight}
                    loading={loading}
                    decoding={decoding}
                    className={className}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isDarkMode ? 0 : 1 }}
                    transition={transition}
                />
            )}
        </>
    );
}
