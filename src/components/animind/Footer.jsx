import { Section } from "./Section";
import { Github, ExternalLink, Linkedin, Mail } from "lucide-react";
import { IconLink } from "../a11y/IconLink";

export function Footer() {
    return (
        <footer className="bg-[#050505] border-t border-white/10 py-20">
            <Section>
                <div className="flex flex-wrap justify-between items-center gap-8">

                    <div className="text-center md:text-left min-w-0">
                        <h2 className="text-2xl font-black text-white tracking-tighter mb-2">ANIMIND</h2>
                        <p className="text-neutral-400 text-sm">© 2026. Designed & Built by Vaibhav Sharma.</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 items-center">
                        <a href="https://animind-v2.vercel.app" target="_blank" rel="noopener noreferrer" className="min-h-11 flex items-center gap-2 px-6 py-3 bg-[#e63946] hover:bg-[#ff4d6d] text-white font-bold uppercase tracking-widest text-sm rounded-full transition-colors">
                            View Live Project <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <a href="https://github.com/vaibhavsharma-2000/animind" target="_blank" rel="noopener noreferrer" className="min-h-11 flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-sm rounded-full transition-colors border border-white/10">
                            View GitHub <Github className="w-4 h-4" aria-hidden="true" />
                        </a>
                    </div>

                    <div className="flex gap-3 text-[#b0b0b0]">
                        <IconLink
                            href="https://www.linkedin.com/in/vaibhavsharma2000"
                            target="_blank"
                            rel="noopener noreferrer"
                            label="Visit LinkedIn profile"
                            className="w-11 h-11 min-w-11 min-h-11 rounded-full flex items-center justify-center text-[#b0b0b0] hover:text-white hover:bg-white/10 transition-colors"
                        >
                            <Linkedin className="w-5 h-5" />
                        </IconLink>
                        <IconLink
                            href="mailto:vb.vaibhav99@gmail.com"
                            label="Send email to Vaibhav Sharma"
                            className="w-11 h-11 min-w-11 min-h-11 rounded-full flex items-center justify-center text-[#b0b0b0] hover:text-white hover:bg-white/10 transition-colors"
                        >
                            <Mail className="w-5 h-5" />
                        </IconLink>
                    </div>

                </div>
            </Section>
        </footer>
    );
}
