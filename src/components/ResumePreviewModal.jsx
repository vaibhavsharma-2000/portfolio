import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Download, ExternalLink, FileText } from 'lucide-react';

export const CV_DRIVE_ID = '12n5l42mpqFmr74iw_JX_Sy4fkp2iIoSt';
export const CV_PREVIEW_URL = `https://drive.google.com/file/d/${CV_DRIVE_ID}/preview`;
export const CV_VIEW_URL = `https://drive.google.com/file/d/${CV_DRIVE_ID}/view`;
export const CV_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${CV_DRIVE_ID}`;

const ResumePreviewModal = ({ isOpen, onClose }) => {
    const closeButtonRef = useRef(null);
    const previousFocusRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (!isOpen) return;

        previousFocusRef.current = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const focusTimer = setTimeout(() => {
            closeButtonRef.current?.focus();
        }, 50);

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown, true);
        return () => {
            clearTimeout(focusTimer);
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown, true);
            if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
                previousFocusRef.current.focus();
            }
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-6"
                    onClick={onClose}
                    role="presentation"
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cv-preview-title"
                        aria-describedby="cv-preview-summary"
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex flex-col w-full max-w-4xl h-[88vh] max-h-[820px] rounded-2xl border border-white/15 bg-[#12110E] shadow-2xl overflow-hidden"
                    >
                        {/* Modal Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-[#171512]">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center text-brand shrink-0">
                                    <FileText className="w-4 h-4" aria-hidden="true" />
                                </div>
                                <div className="min-w-0">
                                    <h2
                                        id="cv-preview-title"
                                        className="font-serif text-lg md:text-xl font-medium text-white truncate"
                                    >
                                        Vaibhav Sharma — Curriculum Vitae
                                    </h2>
                                    <p
                                        id="cv-preview-summary"
                                        className="text-xs text-neutral-400 truncate"
                                    >
                                        Working Student UX Designer at PwC Deutschland · Stuttgart, Germany · MSc Usability Engineering
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <a
                                    href={CV_VIEW_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10 hover:border-white/25 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                >
                                    <span>Open in Drive</span>
                                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                                <a
                                    href={CV_DOWNLOAD_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-dark hover:bg-amber-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                >
                                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Download PDF</span>
                                </a>
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close resume preview"
                                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-white/5 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                >
                                    <X className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </div>
                        </div>

                        {/* Quick-Scan Highlights Bar */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3 border-b border-white/10 bg-[#0D0C0A] text-xs">
                            <div className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                <span className="block text-[10px] uppercase tracking-wider text-brand font-semibold">Current Role</span>
                                <span className="text-neutral-200">PwC Deutschland · Working Student UX</span>
                            </div>
                            <div className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                <span className="block text-[10px] uppercase tracking-wider text-brand font-semibold">Education</span>
                                <span className="text-neutral-200">MSc Usability Engineering (GPA 1.5)</span>
                            </div>
                            <div className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                <span className="block text-[10px] uppercase tracking-wider text-brand font-semibold">Prior Experience</span>
                                <span className="text-neutral-200">TeamViewer GmbH · UX Research Intern</span>
                            </div>
                        </div>

                        {/* Embedded PDF Preview */}
                        <div className="flex-1 bg-[#0a0a0a] relative">
                            <iframe
                                src={CV_PREVIEW_URL}
                                title="Vaibhav Sharma Resume PDF Preview"
                                className="w-full h-full border-0"
                                allow="autoplay"
                                onLoad={() => closeButtonRef.current?.focus()}
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ResumePreviewModal;
