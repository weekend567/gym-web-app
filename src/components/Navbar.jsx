import { useState } from "react";

export default function Navbar({ onLogout }) {
    const [open, setOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/90 border-b border-slate-800 shadow flex items-center justify-between px-4 sm:px-8 py-4">
            {/* Mobile hamburger */}
            <div className="flex items-center gap-4">
                <button
                    className="sm:hidden text-slate-200 focus:outline-none"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle navigation"
                >
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        {open ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                        )}
                    </svg>
                </button>
                {/* Desktop nav links */}
                <div className="hidden sm:flex items-center gap-8">
                    <a href="#hero" className="text-slate-200 hover:text-blue-400 font-semibold text-lg transition">Home</a>
                    <a href="#todo" className="text-slate-200 hover:text-blue-400 font-semibold text-lg transition">Notes</a>
                    <a href="#generate" className="text-slate-200 hover:text-blue-400 font-semibold text-lg transition">Workout</a>
                </div>
            </div>
            <button
                onClick={onLogout}
                className="px-5 py-2 bg-red-700 hover:bg-red-600 text-white rounded-lg font-semibold shadow transition"
            >
                Logout
            </button>
            {/* Mobile nav menu */}
            {open && (
                <div className="absolute top-full left-0 w-full bg-slate-950/95 border-b border-slate-800 flex flex-col items-start gap-2 px-6 py-4 sm:hidden animate-fade-in-down">
                    <a
                        href="#hero"
                        className="w-full py-2 text-slate-200 hover:text-blue-400 font-semibold text-lg transition"
                        onClick={() => setOpen(false)}
                    >
                        Home
                    </a>
                    <a
                        href="#todo"
                        className="w-full py-2 text-slate-200 hover:text-blue-400 font-semibold text-lg transition"
                        onClick={() => setOpen(false)}
                    >
                        Notes
                    </a>
                    <a
                        href="#generate"
                        className="w-full py-2 text-slate-200 hover:text-blue-400 font-semibold text-lg transition"
                        onClick={() => setOpen(false)}
                    >
                        Workout
                    </a>
                    <a
                        href="#contact"
                        className="w-full py-2 text-slate-200 hover:text-blue-400 font-semibold text-lg transition"
                        onClick={() => setOpen(false)}
                    >
                        Workout
                    </a>
                </div>
            )}
        </nav>
    );
}