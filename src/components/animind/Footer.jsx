import { Section } from "./Section";
import { Github, ExternalLink, Linkedin, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-canvas border-t border-border-hairline py-20">
            <Section>
                <div className="flex flex-col md:flex-row justify-between items-center gap-12">

                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-black text-text-primary tracking-tighter mb-2">ANIMIND</h2>
                        <p className="text-text-muted text-sm">© 2026. Designed &amp; Built by Vaibhav Sharma.</p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-6 items-center">
                        <a href="https://animind-v2.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill font-bold uppercase tracking-widest text-sm rounded-full transition-colors">
                            View Live Project <ExternalLink className="w-4 h-4" />
                        </a>
                        <a href="https://github.com/vaibhavsharma-2000/animind" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-surface-elevated hover:bg-surface-hover text-text-primary font-bold uppercase tracking-widest text-sm rounded-full transition-colors border border-border-strong">
                            View GitHub <Github className="w-4 h-4" />
                        </a>
                    </div>

                    <div className="flex gap-6 text-text-secondary">
                        <a href="https://www.linkedin.com/in/vaibhavsharma2000" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                        <a href="mailto:vb.vaibhav99@gmail.com" aria-label="Email" className="hover:text-text-primary transition-colors"><Mail className="w-5 h-5" /></a>
                    </div>

                </div>
            </Section>
        </footer>
    );
}
