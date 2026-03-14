'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import { ArrowRight, Zap, BookOpen, Target } from 'lucide-react';

const examples = [
  { label: 'facebook/react', url: 'facebook/react' },
  { label: 'vercel/next.js', url: 'vercel/next.js' },
  { label: 'torvalds/linux', url: 'torvalds/linux' },
];

export default function HomePage() {
  const [repoUrl, setRepoUrl] = useState('');
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!repoUrl.trim()) return;
    const encoded = encodeURIComponent(repoUrl.trim());
    router.push(`/analyze?repo=${encoded}`);
  }

  function handleExample(url: string) {
    setRepoUrl(url);
    router.push(`/analyze?repo=${encodeURIComponent(url)}`);
  }

  return (
    <div className="min-h-screen bg-[var(--color-gh-bg)]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-4 lg:px-6">
        {/* Hero */}
        <div className="pt-24 pb-16 max-w-2xl">
          <h1 className="text-5xl font-semibold text-[var(--color-gh-text)] leading-tight mb-4 tracking-tight">
            Turn any repository
            <br />
            into a learning system.
          </h1>
          <p className="text-xl text-[var(--color-gh-text-secondary)] leading-relaxed mb-8">
            Paste a GitHub URL. Get documentation, flashcards, DSA problems,
            and quizzes — generated from real code.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-3 mb-4">
            <input
              type="text"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/owner/repo"
              className="flex-1 h-10 rounded-md border border-[var(--color-gh-border)] bg-[var(--color-gh-bg)] px-3 text-sm text-[var(--color-gh-text)] font-mono placeholder:text-[var(--color-gh-text-muted)] focus:outline-none focus:border-[var(--color-gh-blue)] focus:ring-1 focus:ring-[var(--color-gh-blue)] transition-colors"
            />
            <button
              type="submit"
              className="flex items-center gap-2 h-10 px-4 rounded-md bg-[var(--color-gh-green)] hover:bg-[var(--color-gh-green-hover)] text-white text-sm font-semibold transition-colors"
            >
              Analyze Repository
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="text-xs text-[var(--color-gh-text-muted)]">
            Try:{' '}
            {examples.map((ex, i) => (
              <span key={ex.url}>
                <button
                  onClick={() => handleExample(ex.url)}
                  className="text-[var(--color-gh-blue)] hover:underline"
                >
                  {ex.label}
                </button>
                {i < examples.length - 1 && ' · '}
              </span>
            ))}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-24 max-w-2xl">
          {[
            { icon: Zap, label: '2.3s average analysis', desc: 'Powered by Gemini 1.5 Flash' },
            { icon: Target, label: '5 learning modes', desc: 'Overview · Flashcards · DSA · Quiz · Docs' },
            { icon: BookOpen, label: 'Any public repo', desc: 'No auth required for public repositories' },
          ].map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="rounded-md border border-[var(--color-gh-border)] bg-[var(--color-gh-surface)] p-4 hover:border-[var(--color-gh-border-muted)] transition-colors"
            >
              <Icon className="h-5 w-5 text-[var(--color-gh-text-muted)] mb-2" />
              <p className="text-sm font-semibold text-[var(--color-gh-text)] mb-0.5">{label}</p>
              <p className="text-xs text-[var(--color-gh-text-muted)]">{desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-gh-border)] py-6">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-6 flex items-center justify-between text-xs text-[var(--color-gh-text-muted)]">
          <span>© 2024 CodeDNA</span>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-gh-text-secondary)] transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
