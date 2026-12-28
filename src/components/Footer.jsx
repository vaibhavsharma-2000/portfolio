import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Github,
    MapPin,
    ArrowUpRight,
    Copy,
    Check,
    Loader2,
    CheckCircle2,
    AlertCircle,
    Mail,
} from 'lucide-react';
import { toast } from 'sonner';
import { IconLink } from './a11y/IconLink';
import {
    CONTACT_EMAIL,
    CV_PREVIEW_URL,
    AVAILABILITY_TEXT,
    INQUIRY_TOPICS,
    CONTACT_ENDPOINT,
    buildMailtoHref,
    copyEmailToClipboard,
} from '../data/contact';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
    name: '',
    email: '',
    topic: INQUIRY_TOPICS[0],
    message: '',
    website: '', // honeypot field
};

function validateForm(values) {
    const errors = {};
    if (!values.name.trim()) {
        errors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
        errors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
        errors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim()) {
        errors.message = 'Please enter a short message.';
    } else if (values.message.trim().length < 10) {
        errors.message = 'Please include at least 10 characters.';
    }
    return errors;
}

const Footer = () => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
    const [errorMessage, setErrorMessage] = useState('');
    const [copied, setCopied] = useState(false);
    const copyTimeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
        };
    }, []);

    const socials = [
        {
            icon: <span className="text-xs font-semibold">in</span>,
            url: 'https://linkedin.com/in/vaibhavsharma2000',
            label: 'LinkedIn',
            ariaLabel: 'Visit LinkedIn profile',
        },
        {
            icon: <Github className="w-4 h-4" aria-hidden="true" />,
            url: 'https://github.com/vaibhavsharma-2000',
            label: 'GitHub',
            ariaLabel: 'Visit GitHub profile',
        },
        {
            icon: <span className="text-xs font-semibold">Bē</span>,
            url: 'https://behance.net/vaibhavsharma2000',
            label: 'Behance',
            ariaLabel: 'Visit Behance profile',
        },
    ];

    const handleCopyEmail = async () => {
        const ok = await copyEmailToClipboard();
        if (ok) {
            setCopied(true);
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
            copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleFieldChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[field];
                return next;
            });
        }
        if (status === 'error' || status === 'success') {
            setStatus('idle');
            setErrorMessage('');
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validateForm(form);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setStatus('idle');
            return;
        }

        setErrors({});
        setStatus('submitting');
        setErrorMessage('');

        try {
            const response = await fetch(CONTACT_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: form.name.trim(),
                    email: form.email.trim(),
                    topic: form.topic,
                    message: form.message.trim(),
                    website: form.website,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                if (data?.fields && typeof data.fields === 'object') {
                    setErrors(data.fields);
                }
                const message =
                    data?.error ||
                    'Could not send your message right now. You can use the email fallback below.';
                setStatus('error');
                setErrorMessage(message);
                toast.error('Message could not be sent', {
                    description: 'You can use the email link or Copy email button instead.',
                });
                return;
            }

            setForm(INITIAL_FORM);
            setStatus('success');
            toast.success('Message sent', {
                description: "Thanks for reaching out — I'll reply within 24 hours.",
            });
        } catch {
            const fallbackMsg =
                'Unable to connect right now. Please send your message directly via email below.';
            setStatus('error');
            setErrorMessage(fallbackMsg);
            toast.error('Connection issue', {
                description: 'Use the email fallback link or copy the address.',
            });
        }
    };

    const fallbackMailto = buildMailtoHref({
        name: form.name,
        topic: form.topic,
        message: form.message,
    });

    return (
        <footer
            role="contentinfo"
            className="relative bg-canvas pt-0 pb-10 px-6 sm:px-10 overflow-hidden border-t border-border-hairline"
        >
            {/* Subtle Editorial Background Watermark */}
            <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center z-0 overflow-hidden"
            >
                <span className="font-serif font-bold text-[14vw] leading-none tracking-tight text-text-primary/[0.025] whitespace-nowrap uppercase">
                    Get In Touch
                </span>
            </div>

            <div className="max-w-6xl mx-auto relative z-10 pt-20 md:pt-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left Column: Editorial Intro, Availability, Copy Email, Preview CV, Socials & Location */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                        <div className="space-y-5">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-serif text-5xl sm:text-6xl font-normal tracking-tight leading-[1.08] text-text-primary"
                            >
                                Let&apos;s build
                                <br />
                                <span className="text-accent-text">something together.</span>
                            </motion.h2>

                            <p className="text-text-secondary text-sm sm:text-base leading-relaxed max-w-md font-sans">
                                From concept to deployed website in days, not months. Whether you need a full redesign, a new product, or a rapid prototype.
                            </p>
                        </div>

                        {/* Availability & Compact Action Row */}
                        <div className="space-y-4 pt-1">
                            <p className="text-xs text-text-muted tracking-wide font-sans flex items-center gap-2">
                                <span
                                    aria-hidden="true"
                                    className="w-2 h-2 rounded-full bg-status-success shrink-0"
                                />
                                <span>{AVAILABILITY_TEXT}</span>
                            </p>

                            <div className="flex flex-wrap items-center gap-3.5">
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="inline-flex items-center gap-2 px-4 py-2 min-h-10 rounded-full bg-surface-elevated border border-border-strong text-xs font-medium text-text-primary hover:border-accent-border hover:bg-surface-hover transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                    aria-label={`Copy email address ${CONTACT_EMAIL}`}
                                >
                                    {copied ? (
                                        <Check
                                            className="w-3.5 h-3.5 text-accent-text"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Copy
                                            className="w-3.5 h-3.5 text-text-muted"
                                            aria-hidden="true"
                                        />
                                    )}
                                    <span>{copied ? 'Copied' : 'Copy email'}</span>
                                </button>

                                <a
                                    href={`mailto:${CONTACT_EMAIL}`}
                                    className="text-sm text-text-secondary hover:text-accent-text transition-colors select-all rounded px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                    aria-label={`Send email to ${CONTACT_EMAIL}`}
                                >
                                    {CONTACT_EMAIL}
                                </a>

                                <a
                                    href={CV_PREVIEW_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-medium text-text-muted hover:text-accent-text transition-colors ml-1 rounded px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                    aria-label="Preview CV in new tab"
                                >
                                    <span>Preview CV</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </div>
                        </div>

                        {/* Social Buttons & Location */}
                        <div className="pt-5 flex flex-wrap items-center justify-between gap-6 border-t border-border-hairline">
                            <div
                                className="flex items-center gap-3"
                                role="list"
                                aria-label="Social media links"
                            >
                                {socials.map((social) => (
                                    <div key={social.label} role="listitem">
                                        <IconLink
                                            as={motion.a}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ y: -2, scale: 1.05 }}
                                            className="w-10 h-10 rounded-full bg-surface-elevated border border-border-hairline text-text-secondary hover:text-text-primary hover:border-accent-border transition-colors flex items-center justify-center p-0"
                                            label={social.ariaLabel}
                                            title={`${social.label} profile`}
                                        >
                                            {social.icon}
                                        </IconLink>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 text-xs text-text-secondary font-sans">
                                <MapPin
                                    className="w-4 h-4 text-accent-text shrink-0"
                                    aria-hidden="true"
                                />
                                <span>Göppingen, Germany</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Inline Inquiry Form */}
                    <div className="lg:col-span-6">
                        <div className="rounded-2xl bg-surface backdrop-blur-xl border border-border-hairline p-6 sm:p-8 shadow-elevation-lg">
                            <form
                                className="space-y-5"
                                onSubmit={handleSubmit}
                                noValidate
                                aria-label="Send an inquiry"
                            >
                                {/* Hidden Honeypot Field for Spam Protection */}
                                <div className="sr-only" aria-hidden="true">
                                    <label htmlFor="contact-website">Website</label>
                                    <input
                                        id="contact-website"
                                        name="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={form.website}
                                        onChange={(e) =>
                                            handleFieldChange('website', e.target.value)
                                        }
                                    />
                                </div>

                                {/* Name & Email */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="contact-name"
                                            className="block text-[11px] uppercase tracking-[0.12em] text-text-muted mb-1.5 font-sans"
                                        >
                                            Name
                                        </label>
                                        <input
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            placeholder="Alex Morgan"
                                            value={form.name}
                                            onChange={(e) =>
                                                handleFieldChange('name', e.target.value)
                                            }
                                            aria-invalid={Boolean(errors.name)}
                                            aria-describedby={
                                                errors.name ? 'contact-name-error' : undefined
                                            }
                                            className={`w-full rounded-xl bg-canvas border px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-border focus:outline-none transition-colors ${
                                                errors.name
                                                    ? 'border-status-danger'
                                                    : 'border-border-hairline'
                                            }`}
                                        />
                                        {errors.name && (
                                            <p
                                                id="contact-name-error"
                                                role="alert"
                                                className="mt-1.5 text-xs text-status-danger"
                                            >
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-email"
                                            className="block text-[11px] uppercase tracking-[0.12em] text-text-muted mb-1.5 font-sans"
                                        >
                                            Email
                                        </label>
                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            placeholder="alex@company.com"
                                            value={form.email}
                                            onChange={(e) =>
                                                handleFieldChange('email', e.target.value)
                                            }
                                            aria-invalid={Boolean(errors.email)}
                                            aria-describedby={
                                                errors.email ? 'contact-email-error' : undefined
                                            }
                                            className={`w-full rounded-xl bg-canvas border px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-border focus:outline-none transition-colors ${
                                                errors.email
                                                    ? 'border-status-danger'
                                                    : 'border-border-hairline'
                                            }`}
                                        />
                                        {errors.email && (
                                            <p
                                                id="contact-email-error"
                                                role="alert"
                                                className="mt-1.5 text-xs text-status-danger"
                                            >
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Inquiry Topic Pills */}
                                <div>
                                    <span
                                        id="contact-topic-label"
                                        className="block text-[11px] uppercase tracking-[0.12em] text-text-muted mb-2 font-sans"
                                    >
                                        Topic
                                    </span>
                                    <div
                                        role="group"
                                        aria-labelledby="contact-topic-label"
                                        className="flex flex-wrap gap-2"
                                    >
                                        {INQUIRY_TOPICS.map((topicOption) => {
                                            const isSelected = form.topic === topicOption;
                                            return (
                                                <button
                                                    key={topicOption}
                                                    type="button"
                                                    aria-pressed={isSelected}
                                                    onClick={() =>
                                                        handleFieldChange('topic', topicOption)
                                                    }
                                                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                                        isSelected
                                                            ? 'border-accent-border text-accent-text bg-accent-surface'
                                                            : 'border-border-hairline text-text-muted hover:text-text-primary hover:border-border-strong'
                                                    }`}
                                                >
                                                    {topicOption}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Message Textarea */}
                                <div>
                                    <label
                                        htmlFor="contact-message"
                                        className="block text-[11px] uppercase tracking-[0.12em] text-text-muted mb-1.5 font-sans"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={3}
                                        required
                                        placeholder="Tell me a bit about your project, timeline, or role..."
                                        value={form.message}
                                        onChange={(e) =>
                                            handleFieldChange('message', e.target.value)
                                        }
                                        aria-invalid={Boolean(errors.message)}
                                        aria-describedby={
                                            errors.message ? 'contact-message-error' : undefined
                                        }
                                        className={`w-full rounded-xl bg-canvas border px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-border focus:outline-none transition-colors resize-none ${
                                            errors.message
                                                ? 'border-status-danger'
                                                : 'border-border-hairline'
                                        }`}
                                    />
                                    {errors.message && (
                                        <p
                                            id="contact-message-error"
                                            role="alert"
                                            className="mt-1.5 text-xs text-status-danger"
                                        >
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                {/* Inline Success Feedback */}
                                {status === 'success' && (
                                    <div
                                        role="status"
                                        aria-live="polite"
                                        className="flex items-start gap-2.5 rounded-xl bg-surface-elevated border border-status-success/40 px-4 py-3 text-xs text-text-primary"
                                    >
                                        <CheckCircle2
                                            className="w-4 h-4 text-status-success shrink-0 mt-0.5"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            Thanks for your note! Your message has been sent and I&apos;ll reply within 24 hours.
                                        </span>
                                    </div>
                                )}

                                {/* Inline Error Feedback with mailto: Fallback */}
                                {status === 'error' && (
                                    <div
                                        role="alert"
                                        className="rounded-xl bg-surface-elevated border border-status-danger/40 px-4 py-3 text-xs text-text-primary space-y-2.5"
                                    >
                                        <div className="flex items-start gap-2.5">
                                            <AlertCircle
                                                className="w-4 h-4 text-status-danger shrink-0 mt-0.5"
                                                aria-hidden="true"
                                            />
                                            <span>{errorMessage}</span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-3 pl-6">
                                            <a
                                                href={fallbackMailto}
                                                className="inline-flex items-center gap-1.5 font-medium text-accent-text hover:underline"
                                            >
                                                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>Open in email app</span>
                                            </a>
                                            <button
                                                type="button"
                                                onClick={handleCopyEmail}
                                                className="inline-flex items-center gap-1.5 font-medium text-text-secondary hover:text-text-primary underline-offset-2 hover:underline cursor-pointer"
                                            >
                                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>Copy {CONTACT_EMAIL}</span>
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full py-3 rounded-full bg-accent-fill hover:bg-accent-fill-hover disabled:opacity-70 disabled:cursor-not-allowed text-accent-on-fill text-sm font-semibold tracking-wide transition-colors cursor-pointer inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                >
                                    {status === 'submitting' ? (
                                        <>
                                            <Loader2
                                                className="w-4 h-4 animate-spin"
                                                aria-hidden="true"
                                            />
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                        <span>Send message</span>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-20 pt-6 border-t border-border-hairline flex flex-col sm:flex-row justify-between items-center gap-3 text-text-muted text-[10px] uppercase tracking-[0.15em] font-sans">
                    <p>© 2026 Vaibhav Sharma — All Rights Reserved</p>
                    <p>Designed on Figma &amp; Coded with React and Tailwind CSS</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
