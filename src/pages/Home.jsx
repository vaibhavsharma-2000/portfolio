import { lazy, Suspense } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import Marquee from '../components/Marquee';
import SectionHeader from '../components/SectionHeader';
import SEOHead from '../components/SEOHead';

const Bridge = lazy(() => import('../sections/Bridge'));
const Journey = lazy(() => import('../sections/Journey'));
const WorkCarousel = lazy(() => import('../sections/WorkCarousel'));
const BentoGrid = lazy(() => import('../sections/BentoGrid'));
const AIProcess = lazy(() => import('../sections/AIProcess'));
const Articles = lazy(() => import('../sections/Articles'));
const Footer = lazy(() => import('../components/Footer'));

const SectionPlaceholder = ({ minHeight, bgClass = 'bg-[#0a0a0a]' }) => (
    <div aria-hidden="true" className={`${minHeight} w-full ${bgClass}`} />
);

const skillsMarquee = [
    "React", "Figma", "Tailwind CSS", "JavaScript", "Framer",
    "SPSS", "Jira", "UX Design", "User Research", "Prototyping",
    "Design Systems", "A/B Testing", "Usability Testing", "Confluence",
    "HTML", "CSS", "Git", "GitHub", "Responsive Design",
    "Wireframing", "Information Architecture", "Interaction Design",
    "Qualitative Research", "Quantitative Research", "Data Analysis"
];

function Home() {
    return (
        <>
            <SEOHead
                title="Vaibhav Sharma — UX Designer & Working Student at PwC"
                description="Vaibhav Sharma — UX Designer & Working Student at PwC Deutschland in Stuttgart. MSc Usability Engineering. UX research, human-centered design, Figma, and React portfolio."
                keywords="Vaibhav Sharma, UX Designer, UX Researcher, Working Student, PwC Deutschland, Stuttgart, Germany, Usability Engineering, UI/UX Design, User Research, Figma, React, Portfolio, Human-Centered Design, Product Design"
                url="/"
                ogType="website"
            />
            {/* Skip to main content link for accessibility */}
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-brand text-dark px-4 py-2 rounded z-50 font-bold">
                Skip to main content
            </a>
            <main id="main-content" tabIndex={-1} className="bg-dark selection:bg-brand selection:text-dark antialiased outline-none">
                <Navbar />
                <header id="home" role="banner">
                    <Hero />
                </header>

                {/* Skills Marquee */}
                <div className="bg-[#0a0a0a] py-6 md:py-8">
                    <Marquee
                        items={skillsMarquee}
                        speed={35}
                        separator="·"
                        label="Skills"
                        className="px-4 md:px-6"
                    />
                </div>

                <div id="about" className="bg-[#0a0a0a]">
                    <Suspense fallback={<SectionPlaceholder minHeight="min-h-[400vh]" />}>
                        <Bridge />
                    </Suspense>
                </div>

                <section id="experience" aria-label="Experience and Qualifications">
                    <SectionHeader title="Experience & Qualifications" />
                    <Suspense fallback={<SectionPlaceholder minHeight="min-h-[475vh]" bgClass="bg-dark" />}>
                        <Journey />
                    </Suspense>
                </section>

                <div id="work" className="bg-[#0a0a0a]">
                    <Suspense fallback={<SectionPlaceholder minHeight="min-h-[800vh]" />}>
                        <WorkCarousel />
                    </Suspense>
                </div>

                <section id="skills" aria-label="Skills and Toolkit">
                    <SectionHeader title="Skills" />
                    <div id="toolkit">
                        <Suspense fallback={<SectionPlaceholder minHeight="min-h-[95vh]" bgClass="bg-dark" />}>
                            <BentoGrid />
                        </Suspense>
                    </div>
                </section>

                <div id="ai-process" className="bg-[#0a0a0a]">
                    <Suspense fallback={<SectionPlaceholder minHeight="min-h-[155vh]" />}>
                        <AIProcess />
                    </Suspense>
                </div>

                <section id="articles" aria-label="Articles and Publications">
                    <SectionHeader title="Articles & Publications" />
                    <Suspense fallback={<SectionPlaceholder minHeight="min-h-[80vh]" bgClass="bg-dark" />}>
                        <Articles />
                    </Suspense>
                </section>

                {/* Footer / Contact */}
                <div id="contact">
                    <Suspense fallback={<SectionPlaceholder minHeight="min-h-[85vh]" bgClass="bg-dark" />}>
                        <Footer />
                    </Suspense>
                </div>
            </main>
        </>
    );
}

export default Home;
