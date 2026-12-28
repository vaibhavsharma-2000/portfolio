const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_TOPICS = new Set(['Hiring', 'Freelance', 'Collaboration']);
const DEFAULT_TO_EMAIL = 'vb.vaibhav99@gmail.com';

function sanitizeString(value, maxLength) {
    if (typeof value !== 'string') return '';
    return value.trim().slice(0, maxLength);
}

function validatePayload(body) {
    const name = sanitizeString(body?.name, 120);
    const email = sanitizeString(body?.email, 254);
    const rawTopic = sanitizeString(body?.topic, 40);
    const topic = ALLOWED_TOPICS.has(rawTopic) ? rawTopic : 'Hiring';
    const message = sanitizeString(body?.message, 5000);
    const website = sanitizeString(body?.website, 200);

    const fields = {};
    if (!name) {
        fields.name = 'Please enter your name.';
    }
    if (!email || !EMAIL_REGEX.test(email)) {
        fields.email = 'Please enter a valid email address.';
    }
    if (!message || message.length < 10) {
        fields.message = 'Please enter a message (at least 10 characters).';
    }

    return {
        data: { name, email, topic, message, website },
        fields,
        isValid: Object.keys(fields).length === 0,
    };
}

export default async function handler(req, res) {
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed.' });
    }

    let payload = req.body;
    if (typeof payload === 'string') {
        try {
            payload = JSON.parse(payload);
        } catch {
            return res.status(400).json({ error: 'Invalid JSON payload.' });
        }
    }

    const { data, fields, isValid } = validatePayload(payload);

    // Silently accept honeypot bot submissions without delivering email
    if (data.website) {
        return res.status(200).json({ ok: true });
    }

    if (!isValid) {
        return res.status(400).json({
            error: 'Please check the highlighted fields and try again.',
            fields,
        });
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
    const resendApiKey = process.env.RESEND_API_KEY;
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    try {
        if (resendApiKey) {
            const fromEmail =
                process.env.CONTACT_FROM_EMAIL || 'Portfolio Inquiry <onboarding@resend.dev>';
            const upstream = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${resendApiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    from: fromEmail,
                    to: [toEmail],
                    reply_to: data.email,
                    subject: `[${data.topic}] Portfolio inquiry from ${data.name}`,
                    text: [
                        `Name: ${data.name}`,
                        `Email: ${data.email}`,
                        `Topic: ${data.topic}`,
                        '',
                        data.message,
                    ].join('\n'),
                }),
            });

            if (!upstream.ok) {
                return res.status(502).json({
                    error: 'Email service could not deliver your message. Please use the direct email link below.',
                });
            }

            return res.status(200).json({ ok: true });
        }

        if (formspreeEndpoint) {
            const upstream = await fetch(formspreeEndpoint, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    topic: data.topic,
                    message: data.message,
                }),
            });

            if (!upstream.ok) {
                return res.status(502).json({
                    error: 'Could not forward your message right now. Please use the direct email link below.',
                });
            }

            return res.status(200).json({ ok: true });
        }

        if (webhookUrl) {
            const upstream = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    topic: data.topic,
                    message: data.message,
                }),
            });

            if (!upstream.ok) {
                return res.status(502).json({
                    error: 'Could not deliver your message right now. Please use the direct email link below.',
                });
            }

            return res.status(200).json({ ok: true });
        }

        return res.status(503).json({
            error: 'Direct email delivery is currently unavailable. Please send your message using the email link below.',
        });
    } catch {
        return res.status(502).json({
            error: 'Unable to reach the email service. Please use the direct email link below.',
        });
    }
}
