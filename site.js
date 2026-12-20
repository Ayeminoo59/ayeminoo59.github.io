const steps = document.querySelector('#steps')
const original = steps.innerHTML
const local = `<li><b>Browser</b><span>Keep the question on this device.</span></li>
<li><b>Local vector search</b><span>Score the same guide passages in JavaScript.</span></li>
<li><b>SmolLM2 135M</b><span>Use the saved 92 MB model or show guide search.</span></li>`
const buttons = document.querySelectorAll('.switch button')
for (const button of buttons) {
  button.onclick = () => {
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
    steps.innerHTML = button.id === 'online' ? original : local
  }
}

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const tau = Math.PI * 2
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let frame
function draw(ms) {
  ctx.clearRect(0,0,1080,880)
  ctx.save()
  ctx.translate(540,438)
  ctx.rotate(-0.44)
  const phase = motion.matches ? 0 : ms / 6500
  for (let j=0;j<66;j++) {
    const v = j/66*tau
    ctx.beginPath()
    for (let i=0;i<=220;i++) {
      const u=i/220*tau
      const r=124+29*Math.cos(3*u+phase)
      const x=362*Math.cos(u)+r*Math.cos(v+u)*Math.cos(u)
      const y=207*Math.sin(2*u)+r*Math.sin(v+u)
      ctx.lineTo(x,y)
    }
    ctx.strokeStyle=`hsla(${133+44*Math.sin(v+phase)},84%,71%,${.32+.18*Math.cos(v)})`
    ctx.lineWidth=1.6
    ctx.stroke()
  }
  ctx.restore()
}
let last=0
function tick(t) {
  if(t-last>60){draw(t);last=t}
  frame=requestAnimationFrame(tick)
}
function refresh(){
  cancelAnimationFrame(frame)
  draw(0)
  if(!motion.matches && canvas.getBoundingClientRect().bottom>0) frame=requestAnimationFrame(tick)
}
new IntersectionObserver(refresh).observe(canvas)
motion.addEventListener('change',refresh)
refresh()
