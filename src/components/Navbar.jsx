import { useEffect, useRef, useState } from 'react'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const navRef = useRef(null)

    useEffect(() => {
        const handleScroll = () => {
            // Morph when scrolled past 100px
            if (window.scrollY > 100) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 px-4 pointer-events-none">
            <nav
                ref={navRef}
                className={`pointer-events-auto transition-all duration-700 ease-in-out flex items-center justify-between overflow-hidden
          ${scrolled
                        ? 'w-full max-w-4xl bg-surface/60 backdrop-blur-xl rounded-[2rem] border border-white/5 py-3 px-6 shadow-2xl'
                        : 'w-full max-w-7xl bg-transparent rounded-none border-transparent py-4 px-2'
                    }`}
            >
                <div className="flex items-center gap-2">
                    {/* Brand Logo */}
                    <span className={`font-heading tracking-tight font-semibold transition-colors duration-500 ${scrolled ? 'text-text' : 'text-text/90'}`}>
                        Sumknowdis
                    </span>
                    {scrolled && (
                        <span className="font-data text-accent text-xs opacity-80 tracking-widest uppercase hidden sm:inline-block">
                            / Diagnostic
                        </span>
                    )}
                </div>

                {/* Links */}
                <div className={`hidden md:flex items-center gap-8 ${scrolled ? 'text-text/70' : 'text-text/80'} font-heading text-sm font-medium`}>
                    <a href="#what" className="hover:text-accent transition-colors link-lift">Philosophy</a>
                    <a href="#features" className="hover:text-accent transition-colors link-lift">Telemetry</a>
                    <a href="#protocol" className="hover:text-accent transition-colors link-lift">Protocol</a>
                </div>

                {/* CTA */}
                <button
                    className="btn-magnetic px-5 py-2.5 rounded-full font-heading text-sm font-medium"
                    style={{ backgroundColor: '#7B61FF', color: '#fff', boxShadow: '0 0 20px rgba(123,97,255,0.3)' }}
                >
                    <div className="btn-bg-slide" style={{ backgroundColor: '#ffffff22' }} />
                    <span className="relative z-10" style={{ color: '#fff' }}>
                        Take the diagnostic
                    </span>
                </button>
            </nav>
        </div>
    )
}
