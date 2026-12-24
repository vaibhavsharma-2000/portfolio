import { toast } from 'sonner';

export const CONTACT_EMAIL = 'vb.vaibhav99@gmail.com';

export const CV_PREVIEW_URL =
    'https://drive.google.com/file/d/12n5l42mpqFmr74iw_JX_Sy4fkp2iIoSt/view?usp=sharing';

export const AVAILABILITY_TEXT =
    'Available for UX Design & Research roles · Replies within 24h';

export const INQUIRY_TOPICS = ['Hiring', 'Freelance', 'Collaboration'];

export const CONTACT_ENDPOINT =
    import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

export function buildMailtoHref({ name = '', topic = 'Inquiry', message = '' } = {}) {
    const subject = name.trim()
        ? `[${topic}] Inquiry from ${name.trim()}`
        : `[${topic}] Portfolio Inquiry`;
    const params = new URLSearchParams();
    params.set('subject', subject);
    if (message.trim()) {
        params.set('body', message.trim());
    }
    return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
}

export async function copyEmailToClipboard() {
    let copied = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            copied = true;
        } catch {
            copied = false;
        }
    }

    if (!copied && typeof document !== 'undefined') {
        try {
            const textarea = document.createElement('textarea');
            textarea.value = CONTACT_EMAIL;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            textarea.style.pointerEvents = 'none';
            document.body.appendChild(textarea);
            textarea.select();
            copied = document.execCommand('copy');
            document.body.removeChild(textarea);
        } catch {
            copied = false;
        }
    }

    if (copied) {
        toast.success('Email copied to clipboard', {
            description: CONTACT_EMAIL,
        });
    } else {
        toast.error('Unable to copy email automatically', {
            description: `You can reach me at ${CONTACT_EMAIL}`,
        });
    }

    return copied;
}
