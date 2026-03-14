'use client';

import Link from 'next/link';
import { GitBranch, Github } from 'lucide-react';

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-[var(--color-gh-border)] bg-[var(--color-gh-surface)]">
            <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 lg:px-6">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2 text-[var(--color-gh-text)] no-underline hover:text-white transition-colors">
                        <GitBranch className="h-5 w-5 text-[var(--color-gh-green)]" />
                        <span className="text-base font-semibold tracking-tight">CodeDNA</span>
                    </Link>
                    <nav className="hidden md:flex items-center gap-1 ml-4">
                        {['Features', 'Docs'].map((item) => (
                            <span
                                key={item}
                                className="px-3 py-1.5 text-sm text-[var(--color-gh-text-secondary)] hover:text-[var(--color-gh-text)] rounded-md hover:bg-[var(--color-gh-surface-hover)] transition-colors cursor-pointer"
                            >
                                {item}
                            </span>
                        ))}
                    </nav>
                </div>
                <div className="flex items-center gap-3">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-[var(--color-gh-text-secondary)] hover:text-[var(--color-gh-text)] transition-colors"
                    >
                        <Github className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </header>
    );
}
