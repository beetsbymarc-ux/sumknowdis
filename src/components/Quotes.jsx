import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const QUOTES = [
    {
        text: "I'd been calling it a timing problem for eight months. It wasn't. It was never about timing.",
        attr: "Career decision — left hanging for 11 months"
    },
    {
        text: "The friction question is still sitting in my head two weeks later. I haven't answered it. I'm not sure I'm supposed to.",
        attr: "Business pivot — $200k on the line"
    },
    {
        text: "I came in thinking I wanted permission. The mirror showed me I'd already decided. I just didn't want to be the one who decided it.",
        attr: "Relationship — four years in"
    }
]

export default function Quotes() {
    const containerRef = useRef(null)

    useGSAP(() => {
        gsap.from('.quote-card', {
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        })
    }, { scope: containerRef })

    return (
        <section id="quotes" ref={containerRef} className="py-24 md:py-32 bg-background relative z-10">
            <div className="max-w-7xl mx-auto px-8">
                <div className="font-data text-[10px] tracking-[0.24em] uppercase text-text/40 mb-12 flex items-center gap-4">
                    What people say after
                    <div className="flex-1 h-[1px] bg-white/5 max-w-[200px]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/5 border border-white/5">
                    {QUOTES.map((quote, i) => (
                        <div key={i} className="quote-card bg-[#12121A] p-10 md:p-12 relative transition-colors hover:bg-[#15151F]">
                            <span className="font-drama text-6xl leading-[0.5] text-accent/30 block mb-6">"</span>
                            <p className="font-drama italic text-[17px] leading-[1.65] text-text mb-8">
                                {quote.text}
                            </p>
                            <div className="pt-6 border-t border-white/5 flex items-center gap-3">
                                <div className="w-1 h-1 bg-accent rounded-full opacity-60" />
                                <span className="font-data text-[10px] tracking-[0.14em] uppercase text-text/40">
                                    {quote.attr}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
