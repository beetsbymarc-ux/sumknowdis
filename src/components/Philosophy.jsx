import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Philosophy() {
    const containerRef = useRef(null)
    const bgRef = useRef(null)

    useGSAP(() => {
        // Parallax background
        gsap.to(bgRef.current, {
            y: '30%',
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            }
        })

        // Text Reveal (Line by Line)
        gsap.from('.reveal-line', {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.reveal-container',
                start: 'top 80%',
            }
        })
    }, { scope: containerRef })

    return (
        <section
            ref={containerRef}
            className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#050508] py-32"
        >
            {/* Background Parallax Texture */}
            <div
                ref={bgRef}
                className="absolute inset-[-20%] z-0 opacity-20 pointer-events-none mix-blend-screen"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1544256683-108170c9ebbe?q=80&w=2070&auto=format&fit=crop")', // Abstract liquid / bioluminescence
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            {/* Content */}
            <div className="reveal-container relative z-10 w-full max-w-5xl mx-auto px-6 md:px-16 flex flex-col items-start gap-12">

                {/* Statement 1: Standard context */}
                <div className="reveal-line flex gap-6 items-start">
                    <div className="w-12 h-[1px] bg-text/30 mt-3 hidden md:block" />
                    <p className="font-heading text-xl md:text-2xl text-text/60 font-light max-w-2xl leading-relaxed">
                        Most diagnostics focus on: <br />
                        <span className="text-text/80">personality categorizations and broad psychological profiles.</span>
                    </p>
                </div>

                {/* Statement 2: Brand differentiation */}
                <div className="reveal-line flex gap-6 items-start mt-8 md:mt-16">
                    <div className="w-12 h-[2px] bg-accent mt-6 md:mt-10 hidden md:block" />
                    <p className="font-drama italic text-5xl md:text-7xl lg:text-[6rem] leading-[1.1] text-text tracking-tight">
                        We focus on: <br />
                        <span className="text-accent">exposing</span> the exact driver behind your hesitation.
                    </p>
                </div>

            </div>
        </section>
    )
}
