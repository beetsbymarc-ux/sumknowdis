import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Card 1: Diagnostic Shuffler
function DiagnosticShuffler() {
    const [items, setItems] = useState([
        "Not a personality test",
        "Not a general profile",
        "Specific to one decision"
    ])

    useEffect(() => {
        const interval = setInterval(() => {
            setItems(prev => {
                const next = [...prev]
                next.unshift(next.pop())
                return next
            })
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative h-48 w-full flex flex-col items-center justify-center mt-6 overflow-hidden">
            {items.map((item, i) => {
                const isFocus = i === 1
                return (
                    <div
                        key={item}
                        className={`absolute w-full px-6 py-4 rounded-2xl border border-white/5 bg-surface transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex items-center justify-between
              ${isFocus ? 'opacity-100 scale-100 z-20 shadow-[0_0_30px_rgba(123,97,255,0.1)] border-accent/30' :
                                i === 0 ? 'opacity-40 scale-90 -translate-y-12 z-10' :
                                    'opacity-40 scale-90 translate-y-12 z-10'
                            }`}
                    >
                        <span className={`font-data text-xs ${isFocus ? 'text-accent' : 'text-text/50'}`}>0{i + 1}</span>
                        <span className={`font-heading text-sm font-medium ${isFocus ? 'text-text' : 'text-text/50'}`}>{item}</span>
                    </div>
                )
            })}
        </div>
    )
}

// Card 2: Telemetry Typewriter
function TelemetryTypewriter() {
    const [text, setText] = useState('')
    const [isTyping, setIsTyping] = useState(true)
    const fullText = "> ANALYZING DRIVER_PROTECTION...\n> DETECTED: HIDDEN RESISTANCE\n> OVER-PROTECTING: STATUS\n> SUPPRESSED: DESIRE\n> ISOLATING REAL VARIABLE..."
    const containerRef = useRef(null)

    useEffect(() => {
        let i = 0
        let typingInterval

        // Setup observer to only type when in view
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !typingInterval) {
                setText('')
                i = 0
                typingInterval = setInterval(() => {
                    setText(fullText.slice(0, i))
                    i++
                    if (i > fullText.length) {
                        clearInterval(typingInterval)
                        setIsTyping(false)
                        // Restart after a while
                        setTimeout(() => {
                            i = 0
                            setIsTyping(true)
                            typingInterval = setInterval(() => {
                                setText(fullText.slice(0, i))
                                i++
                                if (i > fullText.length) clearInterval(typingInterval)
                            }, 40)
                        }, 5000)
                    }
                }, 40)
            } else if (!entry.isIntersecting && typingInterval) {
                clearInterval(typingInterval)
                typingInterval = null
            }
        }, { threshold: 0.5 })

        if (containerRef.current) observer.observe(containerRef.current)

        return () => {
            clearInterval(typingInterval)
            observer.disconnect()
        }
    }, [])

    return (
        <div ref={containerRef} className="w-full h-48 mt-6 bg-[#05050A] rounded-2xl border border-white/5 p-4 flex flex-col font-data text-xs shadow-inner overflow-hidden relative">
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-white/5">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-text/40 tracking-widest uppercase">Live Feed</span>
            </div>
            <div className="text-accent/80 whitespace-pre-line leading-relaxed flex-1">
                {text}
                <span className={`inline-block w-2.5 h-3.5 bg-accent ml-1 align-middle ${!isTyping ? 'animate-pulse' : ''}`} />
            </div>
            {/* Scanline effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent h-full w-full opacity-50 pointer-events-none animate-scan-slow" />
        </div>
    )
}

// Card 3: Cursor Protocol Scheduler
function CursorScheduler() {
    const containerRef = useRef(null)
    const cursorRef = useRef(null)

    useGSAP(() => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 })

        // Initial position
        tl.set(cursorRef.current, { x: 200, y: 150, opacity: 0 })
            // Enter
            .to(cursorRef.current, { opacity: 1, duration: 0.3 })
            // Move to a day cell (e.g. Wednesday)
            .to(cursorRef.current, {
                x: 145, y: 65,
                duration: 1.2,
                ease: 'power2.inOut'
            })
            // Click simulation (scale down cursor, flash cell)
            .to(cursorRef.current, { scale: 0.85, duration: 0.1 })
            .to('.day-cell-wed', { backgroundColor: 'rgba(123, 97, 255, 0.2)', borderColor: 'rgba(123, 97, 255, 0.8)', duration: 0.1 }, "<")
            .to(cursorRef.current, { scale: 1, duration: 0.1 })

            // Move to "Save" button
            .to(cursorRef.current, {
                x: 120, y: 130,
                duration: 0.8,
                ease: 'power2.inOut',
                delay: 0.5
            })
            // Click Save
            .to(cursorRef.current, { scale: 0.85, duration: 0.1 })
            .to('.save-btn', { scale: 0.95, duration: 0.1 }, "<")
            .to(cursorRef.current, { scale: 1, duration: 0.1 })
            .to('.save-btn', { scale: 1, duration: 0.1 }, "<")

            // Exit path
            .to(cursorRef.current, { y: 200, opacity: 0, duration: 0.5, delay: 0.3 })

            // Reset day cell for next loop
            .set('.day-cell-wed', { backgroundColor: 'transparent', borderColor: 'rgba(255,255,255,0.05)' })

    }, { scope: containerRef })

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

    return (
        <div ref={containerRef} className="w-full h-48 mt-6 bg-surface rounded-2xl border border-white/5 p-5 relative overflow-hidden flex flex-col justify-between">
            {/* Grid */}
            <div className="grid grid-cols-7 gap-2 w-full">
                {days.map((day, i) => (
                    <div
                        key={i}
                        className={`aspect-square rounded border border-white/5 flex items-center justify-center font-data text-[10px] text-text/40 transition-colors
              ${i === 3 ? 'day-cell-wed' : ''}
            `}
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Fake UI Button */}
            <div className="w-full flex justify-end">
                <div className="save-btn px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-heading text-text/60">
                    Embed Question
                </div>
            </div>

            {/* Animated Cursor */}
            <div
                ref={cursorRef}
                className="absolute z-20 pointer-events-none drop-shadow-xl"
                style={{ transformOrigin: 'top left' }}
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent fill-accent" strokeWidth={1}><path d="m4 4 7.07 17 2.51-7.39L21 11.07z" /></svg>
            </div>
        </div>
    )
}

export default function Features() {
    const sectionRef = useRef(null)

    useGSAP(() => {
        gsap.from('.feature-card', {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
            }
        })
    }, { scope: sectionRef })

    return (
        <section id="features" ref={sectionRef} className="py-32 px-6 md:px-16 bg-background relative z-10 w-full max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Card 1 */}
                <div className="feature-card bg-surface/50 backdrop-blur-sm border border-white/5 rounded-[2rem] p-8 hover:bg-surface/80 transition-colors duration-500 shadow-2xl flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-text mb-3">Decision-specific diagnostic</h3>
                    <p className="font-heading text-sm text-text/60 leading-relaxed shadow-sm">
                        Built around one real decision — not your personality. Precision engineered to map exactly where you are stalled.
                    </p>
                    <DiagnosticShuffler />
                </div>

                {/* Card 2 */}
                <div className="feature-card bg-surface/50 backdrop-blur-sm border border-white/5 rounded-[2rem] p-8 hover:bg-surface/80 transition-colors duration-500 shadow-2xl flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-text mb-3">Names the hidden driver</h3>
                    <p className="font-heading text-sm text-text/60 leading-relaxed shadow-sm">
                        Reveals what you’re over-protecting and what you’ve suppressed. The mirror doesn't flinch.
                    </p>
                    <TelemetryTypewriter />
                </div>

                {/* Card 3 */}
                <div className="feature-card bg-surface/50 backdrop-blur-sm border border-white/5 rounded-[2rem] p-8 hover:bg-surface/80 transition-colors duration-500 shadow-2xl flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-accent"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-text mb-3">Friction that lingers</h3>
                    <p className="font-heading text-sm text-text/60 leading-relaxed shadow-sm">
                        Ends with a single friction question designed to stay with you for days. Inescapable cognitive weight.
                    </p>
                    <CursorScheduler />
                </div>

            </div>
        </section>
    )
}
