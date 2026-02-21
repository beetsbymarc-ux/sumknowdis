import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Hero() {
    const containerRef = useRef(null)
    const q1Ref = useRef(null)
    const q2Ref = useRef(null)
    const btnRef = useRef(null)

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo(
            [q1Ref.current, q2Ref.current, btnRef.current],
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
        )
    }, { scope: containerRef })

    return (
        <section
            ref={containerRef}
            className="relative w-full h-[100dvh] bg-background overflow-hidden flex flex-col justify-end pb-24 px-6 md:px-16"
        >
            {/* Background Texture (Neon/Bioluminescence/Microscopy) */}
            <div
                className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop")', // Dark biotech / liquid fluid texture
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            {/* Heavy Primary-To-Black Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />

            {/* Content */}
            <div className="relative z-20 max-w-4xl left-0 md:left-[5%] xl:left-[10%]">
                <h1 className="flex flex-col gap-2">
                    {/* Part 1: Bold Sans */}
                    <span ref={q1Ref} className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-text tracking-tight uppercase opacity-0">
                        Diagnostic beyond
                    </span>
                    {/* Part 2: Massive Serif Italic Drama */}
                    <span ref={q2Ref} className="font-drama italic text-7xl md:text-[8rem] lg:text-[10rem] leading-[0.85] text-accent mt-2 tracking-tight pr-4 opacity-0 mr-[-2rem]">
                        Hesitation.
                    </span>
                </h1>

                <div ref={btnRef} className="mt-12 opacity-0">
                    <button className="btn-magnetic px-8 py-4 rounded-full bg-accent text-white font-heading text-lg font-medium tracking-wide shadow-[0_0_30px_rgba(123,97,255,0.3)] hover:shadow-[0_0_50px_rgba(123,97,255,0.5)] transition-all">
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
