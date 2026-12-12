import { useRef } from 'react'
import { sweepPage, sweepFrom } from '@/components/liquid-glass/glass-sweep'

type Props = { label: string }

declare global {
  interface Window { __toggleTheme?: () => void }
}

const Moon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="dark:hidden"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
)
const Sun = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="hidden dark:block"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
)

export default function ThemeToggle({ label }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const onClick = () => {
    const toggle = () => window.__toggleTheme?.()
    const btn = ref.current
    if (!btn) return toggle()
    const played = sweepPage({ ...sweepFrom(btn, 'center'), work: Promise.resolve(), change: toggle })
    if (!played) toggle()
  }
  return (
    <button ref={ref} id="theme-btn" data-glass-host="" type="button" className="inline-grid size-8 place-items-center rounded-md text-neutral-700 dark:text-white/80 no-underline transition-colors duration-150 hover:bg-black/[.06] active:bg-black/10 dark:hover:bg-white/[.08] dark:active:bg-white/[.12] [&_svg]:size-[18px]" aria-label={label} title={label} onClick={onClick}><Moon /><Sun /></button>
  )
}