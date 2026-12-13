import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X } from 'lucide-react';
import { useDiscovery } from '../context/DiscoveryContext';

interface HistoryItem {
  cmd: string;
  output: string[];
  ok: boolean;
}

export const CommandTerminal: React.FC = () => {
  const { activeOverlay, setActiveOverlay, runTerminalCommand } = useDiscovery();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      cmd: 'INIT',
      ok: true,
      output: [
        'WAIKAR INDUSTRIES // ARCHITECT SHELL v2.0',
        'Type HELP for public utilities, or enter a secret code.',
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeOverlay === 'terminal') {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [activeOverlay]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeOverlay === 'terminal') {
        setActiveOverlay('none');
      }
      if (
        (e.key === '`' || e.key === '~') &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setActiveOverlay(activeOverlay === 'terminal' ? 'none' : 'terminal');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeOverlay, setActiveOverlay]);

  if (activeOverlay !== 'terminal') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    if (trimmed.toUpperCase() === 'CLEAR') {
      setHistory([]);
      setInput('');
      return;
    }
    const res = runTerminalCommand(trimmed);
    setHistory((prev) => [...prev, { cmd: trimmed, output: res.output, ok: res.ok }]);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Architect Command Terminal"
      onClick={() => setActiveOverlay('none')}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[var(--grid)]/50 bg-[#080A0F] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--grid)]">
            <Terminal className="h-4 w-4" />
            <span>ARCHITECT_SHELL // ~</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveOverlay('none')}
            className="rounded p-1 text-[var(--muted)] hover:text-[var(--text)]"
            aria-label="Close terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-4 font-mono-tech text-xs space-y-3">
          {history.map((item, i) => (
            <div key={i} className="space-y-1">
              <div className="text-[var(--vice)]">
                <span className="opacity-60">psw@waikar:~$</span> {item.cmd}
              </div>
              {item.output.map((line, j) => (
                <div
                  key={j}
                  className={item.ok ? 'text-[var(--text)]/90 pl-3' : 'text-[var(--sunset)] pl-3'}
                >
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)]/70 px-4 py-3"
        >
          <span className="font-mono-tech text-xs text-[var(--grid)]">psw@waikar:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter command (e.g. HELP, STATUS, 2002, LUX)..."
            aria-label="Terminal command input"
            className="flex-1 bg-transparent font-mono-tech text-xs text-[var(--text)] placeholder:text-[var(--muted)]/50 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded bg-[var(--grid)] px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#080A0F]"
          >
            RUN
          </button>
        </form>
      </div>
    </div>
  );
};
