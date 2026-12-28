import { Component } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, AlertTriangle } from 'lucide-react';

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
        };
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true,
            error,
        };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Uncaught application error:', error, errorInfo);
    }

    componentDidUpdate(prevProps) {
        if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
            this.setState({ hasError: false, error: null });
        }
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-dark text-white font-sans antialiased flex flex-col justify-center items-center px-6 py-16 selection:bg-brand selection:text-dark">
                    <main
                        id="main-content"
                        tabIndex={-1}
                        role="alert"
                        className="w-full max-w-xl rounded-2xl bg-[#18181b]/90 border border-white/10 backdrop-blur-xl p-8 sm:p-10 text-center shadow-2xl"
                    >
                        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-brand/15 border border-brand/30 text-brand">
                            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand mb-3">
                            Unexpected Error
                        </p>

                        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
                            Something went wrong.
                        </h1>

                        <p className="text-sm sm:text-base leading-relaxed text-neutral-300 max-w-md mx-auto mb-8">
                            We ran into an unexpected issue rendering this view. You can retry loading the page or head back to the portfolio homepage.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <button
                                type="button"
                                onClick={this.handleReset}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-dark hover:bg-amber-300 transition-all duration-200 active:scale-95 cursor-pointer"
                            >
                                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                                <span>Try Again</span>
                            </button>

                            <Link
                                to="/"
                                onClick={this.handleReset}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-white/30 px-6 py-3 text-sm font-medium text-white transition-all duration-200 active:scale-95"
                            >
                                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                <span>Back to Home</span>
                            </Link>
                        </div>
                    </main>
                </div>
            );
        }

        return this.props.children;
    }
}
