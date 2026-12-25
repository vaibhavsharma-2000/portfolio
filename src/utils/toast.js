let sonnerPromise = null;
let isActivated = false;
let isHostReady = false;

const activationListeners = new Set();
const readyResolvers = [];

export function loadSonner() {
    if (!sonnerPromise) {
        sonnerPromise = import('sonner');
    }
    return sonnerPromise;
}

export function isToastHostActive() {
    return isActivated;
}

export function subscribeToastHost(listener) {
    activationListeners.add(listener);
    if (isActivated) {
        listener();
    }
    return () => {
        activationListeners.delete(listener);
    };
}

export function activateToastHost() {
    if (!isActivated) {
        isActivated = true;
        activationListeners.forEach((listener) => listener());
    }
}

export function markToastHostReady() {
    isHostReady = true;
    while (readyResolvers.length > 0) {
        const resolve = readyResolvers.shift();
        resolve();
    }
}

export function resetToastHostReady() {
    isHostReady = false;
}

function waitForToastHostReady() {
    if (isHostReady) {
        return Promise.resolve();
    }
    return new Promise((resolve) => {
        readyResolvers.push(resolve);
    });
}

async function dispatchToast(method, ...args) {
    activateToastHost();
    const [sonnerModule] = await Promise.all([
        loadSonner(),
        waitForToastHostReady(),
    ]);
    const sonnerToast = sonnerModule.toast;
    if (method && typeof sonnerToast[method] === 'function') {
        return sonnerToast[method](...args);
    }
    return sonnerToast(...args);
}

export function toast(...args) {
    return dispatchToast(null, ...args);
}

toast.success = (...args) => dispatchToast('success', ...args);
toast.error = (...args) => dispatchToast('error', ...args);
toast.info = (...args) => dispatchToast('info', ...args);
toast.warning = (...args) => dispatchToast('warning', ...args);
toast.message = (...args) => dispatchToast('message', ...args);
