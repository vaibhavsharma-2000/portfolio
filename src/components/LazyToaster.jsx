import { useEffect, useState } from 'react';
import {
    isToastHostActive,
    loadSonner,
    markToastHostReady,
    resetToastHostReady,
    subscribeToastHost,
} from '../utils/toast';

const TOASTER_OPTIONS = {
    style: {
        background: 'rgba(22, 22, 24, 0.96)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        color: '#f4f4f5',
        borderRadius: '14px',
        backdropFilter: 'blur(12px)',
    },
};

function ToastHostReady() {
    useEffect(() => {
        markToastHostReady();
        return () => {
            resetToastHostReady();
        };
    }, []);

    return null;
}

export default function LazyToaster() {
    const [active, setActive] = useState(isToastHostActive);
    const [ToasterComponent, setToasterComponent] = useState(null);

    useEffect(() => {
        if (active) return undefined;
        return subscribeToastHost(() => {
            setActive(true);
        });
    }, [active]);

    useEffect(() => {
        if (!active || ToasterComponent) return undefined;

        let cancelled = false;
        loadSonner().then((mod) => {
            if (!cancelled) {
                setToasterComponent(() => mod.Toaster);
            }
        });

        return () => {
            cancelled = true;
        };
    }, [active, ToasterComponent]);

    if (!ToasterComponent) {
        return null;
    }

    return (
        <>
            <ToasterComponent
                theme="dark"
                position="bottom-right"
                toastOptions={TOASTER_OPTIONS}
            />
            <ToastHostReady />
        </>
    );
}
