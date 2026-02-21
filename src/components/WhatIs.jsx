import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const IS_ITEMS = [
    "A precise diagnostic built around one decision you're currently sitting with. Not a general profile of who you are.",
    "A mirror. It names the pattern that's running your hesitation — the driver you're over-protecting and the one you've stopped hearing.",
    "A friction question at the end designed to stay with you. Not to be answered — to be sat with.",
    "Under 150 words. Delivered to your inbox. More precise than any conversation you've had about this decision so far."
]

const ISNT_ITEMS = [
    "Therapy. It will not process your feelings or help you heal. That's a different tool for a different need.",
    "A recommendation. It will not tell you what to decide. It will tell you why you haven't.",
    "A personality assessment. What drives you in this decision is not necessarily who you are as a person.",
    "Comfort. If the result reads like a compliment, something went wrong."
]

export default function WhatIs() {
    const containerRef = useRef(null)

    useGSAP(() => {
        gsap.from('.what-card', {
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 75%',
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        })
    }, { scope: containerRef })

    return (
        <section id="what-is" ref={containerRef} className="py-24 md:py-32 bg-background border-t border-white/5 relative z-10">
            <div className="max-w-6xl mx-auto px-8 relative">
                <div className="font-data text-[10px] tracking-[0.24em] uppercase text-text/40 mb-12 flex items-center gap-4">
                    What this is
                    <div className="flex-1 h-[1px] bg-white/5 max-w-[200px]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-white/5 border border-white/5">
                    {/* This Is */}
                    <div className="what-card bg-[#12121A] p-10 md:p-14 transition-colors hover:bg-[#15151F]">
                        <div className="font-data text-[10px] tracking-widest uppercase text-accent mb-10">
                            This is
                        </div>
                        <div className="space-y-8">
                            {IS_ITEMS.map((text, i) => (
                                <div key={i} className="flex gap-4 items-start">
                                    <span className="font-data text-[10px] text-accent mt-1 flex-shrink-0">—</span>
                                    <p className="text-[15px] leading-relaxed text-text/90 font-light">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* This Isn't */}
                    <div className="what-card bg-[#0A0A14] p-10 md:p-14 transition-colors hover:bg-[#0E0E18]">
                        <div className="font-data text-[10px] tracking-widest uppercase text-text/40 mb-10">
                            This isn't
                        </div>
                        <div className="space-y-8">
                            {ISNT_ITEMS.map((text, i) => (
                                <div key={i} className="flex gap-4 items-start">
                                    <span className="font-data text-[10px] text-text/40 mt-1 flex-shrink-0">×</span>
                                    <p className="text-[15px] leading-relaxed text-text/50 font-light">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
