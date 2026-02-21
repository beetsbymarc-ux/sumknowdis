import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
    const containerRef = useRef(null)

    useGSAP(() => {
        gsap.from('.cta-reveal', {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%',
            }
        })
    }, { scope: containerRef })

    return (
        <section ref={containerRef} className="relative w-full py-40 px-6 flex flex-col items-center justify-center bg-background overflow-hidden">

            {/* Background radial glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <div className="w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px] mix-blend-screen" />
            </div>

            <div className="relative z-10 text-center flex flex-col items-center max-w-2xl">
                <h2 className="cta-reveal font-heading font-semibold text-5xl md:text-6xl text-text mb-6 tracking-tight">
                    Ready to face the <span className="font-drama italic text-accent font-normal px-1">friction?</span>
                </h2>
                <p className="cta-reveal font-heading text-lg text-text/60 mb-12 leading-relaxed">
                    Five minutes. No account required. The mirror returns exactly what you put into it.
                </p>

                <div className="cta-reveal">
                    <button className="btn-magnetic px-10 py-5 rounded-full bg-accent text-white font-heading text-xl font-medium tracking-wide shadow-[0_0_40px_rgba(123,97,255,0.4)] hover:shadow-[0_0_60px_rgba(123,97,255,0.6)] transition-all">
                        <div className="btn-bg-slide bg-white" />
                        <span className="relative z-10 text-white group-hover:text-background transition-colors duration-500">
                            Take the diagnostic
                        </span>
                    </button>
                </div>
            </div>
        </section>
    )
}
