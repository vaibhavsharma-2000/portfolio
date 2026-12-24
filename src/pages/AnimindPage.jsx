import SEOHead from "../components/SEOHead";
import CaseStudyLayout from "../components/CaseStudyLayout";

// Import all section components
import { Hero } from "../components/animind/Hero";
import { ProblemSpace } from "../components/animind/ProblemSpace";
import { Research } from "../components/animind/Research";
import { Process } from "../components/animind/Process";
import { DesignSystem } from "../components/animind/DesignSystem";
import { Wireframing } from "../components/animind/Wireframing";
import { Solutions } from "../components/animind/Solutions";
import { HighFidelity } from "../components/animind/HighFidelity";
import { Outcome } from "../components/animind/Outcome";
import { Footer } from "../components/animind/Footer";

// Import Animind-specific styles
import "../styles/animind.css";

const ANIMIND_SECTIONS = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "research", label: "Research" },
    { id: "process", label: "Process" },
    { id: "design-system", label: "Design System" },
    { id: "wireframing", label: "Wireframing" },
    { id: "solutions", label: "Solutions" },
    { id: "high-fidelity", label: "High-Fidelity" },
    { id: "outcome", label: "Outcome" },
];

const ANIMIND_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "AniMind — Anime Discovery UX Case Study",
    "author": {
        "@type": "Person",
        "name": "Vaibhav Sharma",
        "url": "https://www.vaibhavsharma.de"
    },
    "description": "UX case study for AniMind, a social platform to catalog, review, and curate your personal anime journey. Featuring user research, design systems, and React front-end development.",
    "url": "https://www.vaibhavsharma.de/work/animind",
    "dateCreated": "2026",
    "genre": "UX Case Study",
    "keywords": "AniMind, anime app, UX case study, UX research, design system, React, Figma, product design",
    "tools": ["Figma", "React", "Gemini", "Google Stitch"],
    "inLanguage": "en"
};

export default function AnimindPage() {
    return (
        <CaseStudyLayout
            projectSlug="animind"
            sections={ANIMIND_SECTIONS}
            bgClassName="bg-canvas"
            className="animind-page font-sans selection:bg-accent-fill selection:text-accent-on-fill"
            beforeFooter={<Footer />}
        >
            <SEOHead
                title="AniMind — Anime Discovery UX Case Study"
                description="UX case study for AniMind, a social platform to catalog, review, and curate your personal anime journey. Featuring user research, design systems, and React front-end development."
                url="/work/animind"
                keywords="AniMind, anime app, UX case study, UX research, design system, React, Figma, Vaibhav Sharma"
                jsonLd={ANIMIND_JSON_LD}
            />

            {/* Page Content */}
            <article>
                <div id="overview" className="scroll-mt-20">
                    <Hero />
                </div>
                <div id="problem" className="scroll-mt-20">
                    <ProblemSpace />
                </div>
                <div id="research" className="scroll-mt-20">
                    <Research />
                </div>
                <div id="process" className="scroll-mt-20">
                    <Process />
                </div>
                <div id="design-system" className="scroll-mt-20">
                    <DesignSystem />
                </div>
                <div id="wireframing" className="scroll-mt-20">
                    <Wireframing />
                </div>
                <div id="solutions" className="scroll-mt-20">
                    <Solutions />
                </div>
                <div id="high-fidelity" className="scroll-mt-20">
                    <HighFidelity />
                </div>
                <div id="outcome" className="scroll-mt-20">
                    <Outcome />
                </div>
            </article>
        </CaseStudyLayout>
    );
}
