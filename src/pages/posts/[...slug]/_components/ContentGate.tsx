import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassCard, GlassSlideToConfirm } from '@/components/liquid-glass'
import { sweepPage, sweepFrom } from '@/components/liquid-glass/glass-sweep'

const POOL = '░▒▓█▚▞▙▟■□◆◇●○※#$%&@*+=?Ж฿ΞΨΩ₪¥§'
const scramble = (s: string) => s.replace(/\S/g, () => POOL[(Math.random() * POOL.length) | 0])

function encrypt(root: Element) {
  const saved: [Text, string][] = []
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let n: Node | null
  while ((n = walk.nextNode())) {
    const t = n as Text
    if (!t.data.trim() || t.parentElement?.closest('script,style,[data-gate]')) continue
    saved.push([t, t.data])
    t.data = scramble(t.data)
  }
  return () => saved.forEach(([t, s]) => (t.data = s))
}

export default function ContentGate({ id }: { id: string }) {
  const key = 'gate:' + id
  const [open, setOpen] = useState<boolean | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const restore = useRef<(() => void) | null>(null)
  const [small, setSmall] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 480px)').matches)
  useEffect(() => { const m = matchMedia('(max-width: 480px)'); const f = () => setSmall(m.matches); f(); m.addEventListener ? m.addEventListener('change', f) : m.addListener(f); return () => { m.removeEventListener ? m.removeEventListener('change', f) : m.removeListener(f) } }, [])
  useEffect(() => setOpen(localStorage.getItem(key) === '1'), [key])
  useEffect(() => {
    if (open !== false) return
    const main = document.querySelector('main')
    if (main) restore.current = encrypt(main)
    window.scrollTo(0, 0); document.documentElement.style.overflow = 'hidden'; const kick = () => window.dispatchEvent(new Event('resize')); const t1 = setTimeout(kick, 120), t2 = setTimeout(kick, 500); document.fonts?.ready.then(kick)
    return () => {
      clearTimeout(t1); clearTimeout(t2); document.documentElement.style.overflow = ''
      restore.current?.()
      restore.current = null
    }
  }, [open])
  if (open !== false) return null

  const unlock = () => {
    localStorage.setItem(key, '1')
    const change = () => flushSync(() => setOpen(true))
    const el = root.current?.querySelector('[role="slider"]') ?? root.current
    const played = el ? sweepPage({ ...sweepFrom(el, 'center'), work: Promise.resolve(), change }) : false
    if (!played) change()
  }

  return (
    <div ref={root} data-gate="" className="fixed left-0 top-0 z-[100] h-[100dvh] w-full grid place-items-center bg-black/40">
      <GlassCard material="clear" className="flex w-[min(90vw,420px)] flex-col items-center gap-4 rounded-3xl p-5 text-center sm:p-7">
        <h2 className="text-lg font-semibold sm:text-xl">内容提示</h2>
        <p className="text-[13px] leading-relaxed opacity-75 sm:text-sm">本文包含较多粗俗用语与情绪化表达，可能引起部分读者不适。继续阅读即表示您已知悉并同意。</p>
        <div className="w-full">
          <GlassSlideToConfirm size={small ? "md" : "lg"} onConfirm={unlock} successLabel="已解锁">滑动以继续阅读</GlassSlideToConfirm>
        </div>
      </GlassCard>
    </div>
  )
}
