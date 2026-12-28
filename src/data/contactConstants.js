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
