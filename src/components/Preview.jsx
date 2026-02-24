import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Preview() {
    const containerRef = useRef(null)

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 75%'
            }
        })

        tl.from('.preview-text-elem', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        })

        tl.from('.preview-card', {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.4")

        tl.from('.driver-bar-fill', {
            width: '0%',
            duration: 1.5,
            stagger: 0.2,
            ease: 'power3.out'
        }, "-=0.5")
    }, { scope: containerRef })

    return (
        <section id="preview" ref={containerRef} className="py-24 md:py-32 bg-background border-t border-white/5 relative z-10">
            <div className="max-w-6xl mx-auto px-8">
                <div className="font-data tracking-widest uppercase text-text/40 mb-12 flex items-center gap-4" style={{ fontSize: '10px' }}>
                    Sample output
                    <div className="flex-1 bg-white/5 max-w-xs" style={{ height: '1px' }} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Text Side */}
                    <div className="max-w-lg">
                        <h2 className="preview-text-elem font-heading text-4xl md:text-5xl font-semibold mb-6 tracking-tight" style={{ lineHeight: 1.15 }}>
                            The reveal is clinical.<br />
                            <span className="font-drama italic text-accent font-normal tracking-normal">Not kind.</span>
                        </h2>
                        <p className="preview-text-elem text-text/60 mb-6 font-light leading-relaxed" style={{ fontSize: '15px' }}>
                            It names your dominant decision driver, identifies which one you've been optimizing at the expense of everything else, and surfaces the driver you've been systematically ignoring.
                        </p>
                        <p className="preview-text-elem text-text/60 font-light leading-relaxed" style={{ fontSize: '15px' }}>
                            Most people recognize the pattern immediately. Some sit with it for days.
                        </p>
                    </div>

                    {/* Diagnostic Card Side */}
                    <div className="preview-card bg-surface/40 border border-white/10 rounded-2xl p-8 md:p-10 relative overflow-hidden backdrop-blur-md">
                        {/* Dark gradient overlay covering the bottom text */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/95 pointer-events-none" style={{ zIndex: 2 }} />

                        {/* Header */}
                        <div className="flex justify-between items-start border-b border-white/5 pb-6 mb-8 relative" style={{ zIndex: 3 }}>
                            <div className="font-data uppercase leading-relaxed text-text/40" style={{ fontSize: '9px', letterSpacing: '0.22em' }}>
                                Decision Mirror<br />
                                <span>Diagnostic Output</span>
                            </div>
                            <div className="font-data uppercase text-accent border border-accent/30 px-3 py-1.5 rounded-sm" style={{ fontSize: '9px', letterSpacing: '0.14em' }}>
                                Confidential
                            </div>
                        </div>

                        {/* Drivers */}
                        <div className="space-y-6 relative" style={{ zIndex: 3 }}>
                            <div>
                                <div className="flex justify-between font-data uppercase text-text/40 mb-2.5" style={{ fontSize: '10px', letterSpacing: '0.16em' }}>
                                    Dominant Driver <span className="text-accent">Certainty</span>
                                </div>
                                <div className="bg-white/5 relative" style={{ height: '2px' }}>
                                    <div className="driver-bar-fill h-full bg-accent/60" style={{ width: '84%' }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between font-data uppercase text-text/40 mb-2.5" style={{ fontSize: '10px', letterSpacing: '0.16em' }}>
                                    Over-optimized <span className="text-accent">Significance</span>
                                </div>
                                <div className="bg-white/5 relative" style={{ height: '2px' }}>
                                    <div className="driver-bar-fill h-full bg-accent/40" style={{ width: '71%' }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between font-data uppercase text-text/40 mb-2.5" style={{ fontSize: '10px', letterSpacing: '0.16em' }}>
                                    Crowded out <span className="text-accent">Freedom</span>
                                </div>
                                <div className="bg-white/5 relative" style={{ height: '2px' }}>
                                    <div className="driver-bar-fill h-full bg-text/20" style={{ width: '18%' }} />
                                </div>
                            </div>
                        </div>

                        {/* Blurred Reveal Text */}
                        <div className="mt-8 text-text/60 select-none relative" style={{ fontSize: '14px', lineHeight: 1.8, filter: 'blur(4px)', zIndex: 1 }}>
                            <p><strong className="text-text font-medium">You are not afraid of making the wrong decision.</strong> You are afraid of making a decision that cannot be undone — and having to live as the person who made it. Certainty is not your goal; it's your protection.</p>
                            <br />
                            <p>What's running this stall is not caution. It's the quiet certainty that if you wait long enough, the decision will become obvious, or necessary, or someone else's fault. That's not discernment. That's deferral with better branding.</p>
                            <br />
                            <p className="text-text/40 italic">Your freedom driver — the one that knows what it actually wants — has been in the room the whole time. You've been talking over it.</p>
                        </div>

                        {/* Lock text */}
                        <div className="absolute bottom-8 left-0 right-0 text-center" style={{ zIndex: 5 }}>
                            <p className="font-data uppercase text-white/50" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>
                                Complete the diagnostic to receive your mirror
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
