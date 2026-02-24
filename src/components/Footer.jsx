export default function Footer() {
    return (
        <footer className="relative w-full bg-[#05050A] rounded-t-[4rem] px-8 md:px-16 pt-24 pb-8 overflow-hidden z-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col">

                {/* Top Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-24">

                    {/* Brand Col */}
                    <div className="md:col-span-2">
                        <h3 className="font-heading font-semibold text-2xl text-text mb-2 tracking-tight">Sumknowdis</h3>
                        <p className="font-heading text-sm text-text/50 max-w-sm">
                            The Decision Mirror. A clinical diagnostic that reveals why you’re stalling on a decision you’ve already made.
                        </p>
                    </div>

                    {/* Links Col 1 */}
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-accent text-xs tracking-widest uppercase mb-2">Navigation</span>
                        <a href="#what" className="font-heading text-sm text-text/60 hover:text-accent transition-colors link-lift w-fit">Philosophy</a>
                        <a href="#features" className="font-heading text-sm text-text/60 hover:text-accent transition-colors link-lift w-fit">Telemetry</a>
                        <a href="#protocol" className="font-heading text-sm text-text/60 hover:text-accent transition-colors link-lift w-fit">Protocol</a>
                    </div>

                    {/* Links Col 2 */}
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-accent text-xs tracking-widest uppercase mb-2">Legal</span>
                        <a href="#" className="font-heading text-sm text-text/60 hover:text-accent transition-colors link-lift w-fit">Privacy Policy</a>
                        <a href="#" className="font-heading text-sm text-text/60 hover:text-accent transition-colors link-lift w-fit">Terms of Service</a>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
                    <p className="font-heading text-xs text-text/40">
                        © {new Date().getFullYear()} Sumknowdis. All rights reserved.
                    </p>

                    {/* Status Indicator */}
                    <div className="flex items-center gap-2 bg-surface px-4 py-2 rounded-full border border-white/5">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                        <span className="font-data text-[10px] text-text/50 tracking-widest uppercase">System Operational</span>
                    </div>
                </div>

            </div>
        </footer>
    )
}
