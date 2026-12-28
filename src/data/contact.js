import { toast } from '../utils/toast';
import { CONTACT_EMAIL } from './contactConstants';

export {
    CONTACT_EMAIL,
    CV_PREVIEW_URL,
    AVAILABILITY_TEXT,
    INQUIRY_TOPICS,
    CONTACT_ENDPOINT,
    buildMailtoHref,
} from './contactConstants';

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
