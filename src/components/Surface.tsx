import {useEffect,useRef} from 'react'

// A projected travelling wave, sampled along both axes of the same surface.
function mesh(t:number){
 const n=48
 const points=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>{
  const u=i/n*2-1,v=j/n*2-1
  const ridge=v-.24*Math.sin(3*u+t)
  const z=Math.exp(-2.1*u*u-4*ridge*ridge)*Math.cos(4*ridge-t*.55)
  const wave=Math.sin(4*u-2*v+t)
  return (300+167*u+124*v).toFixed(1)+' '+(213+65*v-51*u-121*z-23*wave).toFixed(1)
 }))
 return points.map((row,i)=>'M'+row.join('L')+'M'+points.map(col=>col[i]).join('L')).join('')
}
export default function Surface(){
 const ref=useRef<SVGPathElement>(null)
 useEffect(()=>{
  const path=ref.current!
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false,frame=0,last=0,t=0
  function draw(now:number){
   if(now-last>=40){
    t+=Math.min(now-last,80)*.00048
    last=now
    path.setAttribute('d',mesh(t))
   }
   frame=requestAnimationFrame(draw)
  }
  function sync(){
   cancelAnimationFrame(frame)
   if(visible&&!reduce.matches)frame=requestAnimationFrame(draw)
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(path)
  reduce.addEventListener('change',sync)
  return ()=>{observer.disconnect();reduce.removeEventListener('change',sync);cancelAnimationFrame(frame)}
 },[])
 return <figure aria-hidden="true"><svg viewBox="0 0 600 360" fill="none" stroke="currentColor" strokeWidth=".87"><path ref={ref} d={mesh(0)}/></svg></figure>
}
