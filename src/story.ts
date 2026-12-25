// Plays the phone frames as the page scrolls. Without this script, or with
// reduced motion, the page shows the opened phone as a still picture.
const story = document.querySelector<HTMLElement>('.story')
if (story && document.documentElement.classList.contains('moves')) {
  const stage = story.querySelector<HTMLElement>('.stage')!
  const canvas = story.querySelector('canvas')!
  const pen = canvas.getContext('2d')!
  const urls: string[] = JSON.parse(story.dataset.frames!)
  const last = urls.length - 1
  const ready: (HTMLImageElement | undefined)[] = []
  let now = 0
  let drawn = -1
  let running = false

  // Coarse to fine, so that a quick scroll already has something to show.
  const order = [0, last]
  for (const step of [8, 4, 2, 1]) for (let i = 0; i <= last; i += step) if (!order.includes(i)) order.push(i)

  const nearest = (i: number) => {
    for (let d = 0; d <= last; d++) {
      if (ready[i - d]) return i - d
      if (ready[i + d]) return i + d
    }
    return -1
  }
  const target = () => {
    const box = story.getBoundingClientRect()
    const p = -box.top / Math.max(1, box.height - innerHeight)
    return Math.min(1, Math.max(0, (p - 0.02) / 0.76))
  }
  const paint = () => {
    const i = nearest(Math.round(now * last))
    if (i >= 0 && i !== drawn) {
      pen.drawImage(ready[i]!, 0, 0, canvas.width, canvas.height)
      drawn = i
    }
    const step = now < 0.24 ? '0' : now < 0.93 ? '1' : '2'
    if (stage.dataset.step !== step || !stage.dataset.on) {
      stage.dataset.step = step
      stage.dataset.on = 'yes'
      stage.querySelector<HTMLElement>('.one')!.inert = step !== '0'
      stage.querySelector<HTMLElement>('ul')!.inert = step !== '2'
    }
  }
  const tick = () => {
    const goal = target()
    now += (goal - now) * 0.2
    if (Math.abs(goal - now) < 0.0015) now = goal
    paint()
    running = now !== goal
    if (running) requestAnimationFrame(tick)
  }
  const wake = () => {
    if (!running) {
      running = true
      requestAnimationFrame(tick)
    }
  }

  const load = async () => {
    const queue = [...order]
    const worker = async () => {
      for (let i = queue.shift(); i !== undefined; i = queue.shift()) {
        const img = new Image()
        img.src = urls[i]
        try {
          await img.decode()
          ready[i] = img
          drawn = drawn === i ? -1 : drawn
          wake()
          paint()
        } catch {
          // A missing frame is skipped; its neighbour is shown instead.
        }
      }
    }
    await Promise.all(Array.from({ length: 6 }, worker))
  }

  now = target()
  paint()
  addEventListener('scroll', wake, { passive: true })
  addEventListener('resize', wake)
  if (document.readyState === 'complete') load()
  else addEventListener('load', load, { once: true })
}
