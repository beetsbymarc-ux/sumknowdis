import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
    {
        num: "01",
        title: "Name the decision",
        desc: "Two anchor questions. You describe the decision and where you are with it. The diagnostic only works if it's about something real.",
        AnimComponent: () => (
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-accent/40 animate-[spin_20s_linear_infinite]" fill="none" strokeWidth="1">
                <circle cx="50" cy="50" r="40" strokeDasharray="4 4" />
                <circle cx="50" cy="50" r="30" strokeDasharray="4 4" className="animate-[spin_10s_linear_infinite_reverse] origin-center" />
                <rect x="25" y="25" width="50" height="50" className="animate-[spin_15s_linear_infinite] origin-center" />
            </svg>
        )
    },
    {
        num: "02",
        title: "Answer the diagnostic",
        desc: "12–15 slider statements. They're not obvious. Rate each one honestly — there are no strategically useful answers here.",
        AnimComponent: () => (
            <div className="w-full h-full relative overflow-hidden border border-accent/20 rounded">
                {/* Grid dots background */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #7B61FF 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
                {/* Scanning laser line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-accent shadow-[0_0_10px_#7B61FF] animate-[scan_3s_ease-in-out_infinite]" />
            </div>
        )
    },
    {
        num: "03",
        title: "Receive your mirror",
        desc: "Enter your email. Your reveal lands in your inbox — a short, precise read on your dominant driver, what you're over-protecting, and what's been crowded out.",
        AnimComponent: () => (
            <svg viewBox="0 0 100 50" className="w-full h-full stroke-accent" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path
                    d="M0 25 L30 25 L40 5 L50 45 L60 25 L100 25"
                    strokeDasharray="200"
                    strokeDashoffset="200"
                    className="animate-[pulse-path_2s_ease-in-out_infinite]"
                />
            </svg>
        )
    },
    {
        num: "04",
        title: "Sit with the question",
        desc: "One friction question at the end. You don't need to answer it. You need to notice how uncomfortable it makes you feel.",
        AnimComponent: () => (
            <div className="w-full h-full flex items-center justify-center relative">
                <div className="w-4 h-4 bg-accent rounded-full animate-ping absolute opacity-75"></div>
                <div className="w-4 h-4 bg-accent rounded-full relative z-10 shadow-[0_0_15px_#7B61FF]"></div>
            </div>
        )
    }
]

export default function Protocol() {
    const sectionRef = useRef(null)

    useGSAP(() => {
        const cards = gsap.utils.toArray('.protocol-card')

        // Pre-set all cards except the first one to be hidden below
        gsap.set(cards.slice(1), { y: '100%', opacity: 0 })

        // We pin the entire section and animate cards as we scroll through
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: `+=${cards.length * 100}%`,
                scrub: true,
                pin: true,
            }
        })

        // Step through each card to stack them
        cards.forEach((card, i) => {
            // Except the very last card
            if (i < cards.length - 1) {
                tl.to(card, {
                    scale: 0.9,
                    filter: 'blur(20px)',
                    opacity: 0.5,
                    duration: 1,
                }, i) // start at time 'i' in the timeline

                // Bring in the next card
                tl.to(cards[i + 1], {
                    y: '0%',
                    opacity: 1,
                    duration: 1,
                }, i) // start simultaneously
            }
        })

    }, { scope: sectionRef })

    return (
        <section id="protocol" ref={sectionRef} className="relative w-full h-screen bg-background overflow-hidden">
            {STEPS.map((step, i) => (
                <div
                    key={i}
                    className="protocol-card absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-16 bg-background"
                    style={{ zIndex: i + 1 }} // solid bg to hide cards behind
                >
                    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 pt-16 md:pt-0">

                        {/* Text Side */}
                        <div className="flex-1 max-w-lg">
                            <div className="font-data text-accent tracking-widest text-sm mb-6 flex items-center gap-4">
                                <span className="w-8 h-[1px] bg-accent/50" />
                                STEP {step.num}
                            </div>
                            <h2 className="font-heading font-semibold text-4xl md:text-5xl lg:text-6xl text-text mb-6 tracking-tight">
                                {step.title}
                            </h2>
                            <p className="font-heading text-lg text-text/60 leading-relaxed shadow-sm">
                                {step.desc}
                            </p>
                        </div>

                        {/* Visual Canvas Side */}
                        <div className="w-full md:w-1/2 aspect-square max-h-[400px] flex items-center justify-center p-8 relative">
                            <div className="absolute inset-0 bg-surface/30 rounded-[3rem] border border-white/5 backdrop-blur-md" />
                            <div className="relative z-10 w-full h-full p-12">
                                <step.AnimComponent />
                            </div>
                        </div>

                    </div>
                </div>
            ))}
        </section>
    )
}
