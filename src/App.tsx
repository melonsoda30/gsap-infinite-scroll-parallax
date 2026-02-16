
import { useRef } from 'react'
import './App.css'
import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(Observer)

const projects = [
  {
    "name": "Ethereal Echoes",
    "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
    "year": "2025",
    "desc": "Exploration of digital soundscapes and visual harmony."
  },
  {
    "name": "Nebula Nexus",
    "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    "year": "2024",
    "desc": "Connecting cosmic data through interactive neural networks."
  },
  {
    "name": "Solaris Strata",
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    "year": "2024",
    "desc": "Visualizing renewable energy layers in urban environments."
  },
  {
    "name": "Vortex Vision",
    "image": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
    "year": "2023",
    "desc": "A high-speed dive into generative geometry and flow."
  },
  {
    "name": "Prism Portal",
    "image": "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=2070&auto=format&fit=crop",
    "year": "2023",
    "desc": "Refracting reality through immersive light installations."
  }
]

// Triple the projects to create seamless wrapping
const infiniteProjects = [...projects, ...projects, ...projects]

function App() {
  const bgStripRef = useRef<HTMLUListElement>(null)
  const miniImgStripRef = useRef<HTMLDivElement>(null)
  const textStripRef = useRef<HTMLDivElement>(null)
  const textItemsRef = useRef<(HTMLDivElement | null)[]>([])
  
  const scrollPos = useRef(0)
  const targetPos = useRef(0)
  const itemHeight = useRef(0)
  const miniItemHeight = useRef(250)
  const snapTimeout = useRef<number | null>(null)

  useGSAP(() => {
    itemHeight.current = window.innerHeight
    const totalHeight = projects.length * itemHeight.current

    scrollPos.current = -totalHeight
    targetPos.current = -totalHeight

    const snapToItem = () => {
      const snappedY = Math.round(targetPos.current / itemHeight.current) * itemHeight.current
      
      gsap.to(targetPos, {
        current: snappedY,
        duration: 0.5,
        ease: "power2.out", 
        overwrite: true
      })
    }

    const observer = Observer.create({
      type: "wheel",
      wheelSpeed: -1,
      onChange: (self: any) => {
        gsap.killTweensOf(targetPos)
        targetPos.current = scrollPos.current
        
        if (snapTimeout.current) clearTimeout(snapTimeout.current)
        
        targetPos.current += (self.deltaY || 0) * 4.5
        
        snapTimeout.current = setTimeout(snapToItem, 400)
      },
      tolerance: 10,
      preventDefault: true
    })

    const update = () => {
   
      scrollPos.current += (targetPos.current - scrollPos.current) * 0.2
      
      const currentY = scrollPos.current
      
      if (currentY > 0) {
        scrollPos.current -= totalHeight
        targetPos.current -= totalHeight
      } else if (currentY < -totalHeight * 2) {
        scrollPos.current += totalHeight
        targetPos.current += totalHeight
      }

      if (bgStripRef.current) {
        gsap.set(bgStripRef.current, { y: scrollPos.current })
      }
      
      const progress = scrollPos.current / itemHeight.current
      const miniY = progress * miniItemHeight.current
      
      if (miniImgStripRef.current) {
        gsap.set(miniImgStripRef.current, { y: miniY })
      }
      if (textStripRef.current) {
        gsap.set(textStripRef.current, { y: miniY })
      }

      textItemsRef.current.forEach((item, i) => {
        if (!item) return
        
        const itemCenterY = (i * miniItemHeight.current) + miniY + (miniItemHeight.current / 2)
        const containerCenterY = 125
        const distanceFromCenter = itemCenterY - containerCenterY
        
        const nameNode = item.querySelector('.p-name')
        const yearNode = item.querySelector('.p-year')
        const numNode = item.querySelector('.p-num')
        const descNode = item.querySelector('.p-desc')
        const topRow = item.querySelector('.top-row')
        const bottomRow = item.querySelector('.bottom-row')

        // Parallax
        if (nameNode) gsap.set(nameNode, { y: distanceFromCenter * 0.1 })
        if (yearNode) gsap.set(yearNode, { y: distanceFromCenter * -0.05 })
        if (numNode) gsap.set(numNode, { y: distanceFromCenter * 0.15 })
        if (descNode) gsap.set(descNode, { y: distanceFromCenter * -0.1 })

        const topOpacity = Math.max(0, 1 - Math.abs(distanceFromCenter - 40) / 100)
        const bottomOpacity = Math.max(0, 1 - Math.abs(distanceFromCenter + 40) / 100)

        if (topRow) gsap.set(topRow, { opacity: topOpacity })
        if (bottomRow) gsap.set(bottomRow, { opacity: bottomOpacity })
      })
    }

    gsap.ticker.add(update)

    return () => {
      observer.kill()
      gsap.ticker.remove(update)
      if (snapTimeout.current) clearTimeout(snapTimeout.current)
      gsap.killTweensOf(targetPos)
    }
  }, [])

  return (
    <div className='fixed w-full h-[100svh] overflow-hidden bg-black cursor-grab active:cursor-grabbing'>
      <ul ref={bgStripRef} className='absolute top-0 left-0 w-full'>
        {infiniteProjects.map((project, i) => (
          <li key={i} className='w-full h-[100vh] relative'>
            <img 
              src={project.image} 
              alt={project.name} 
              className='w-full h-full object-cover opacity-50' 
            />
          </li>
        ))}
      </ul>

      <div className='fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white w-[60%] h-[250px] shadow-2xl overflow-hidden pointer-events-none'>
        
     
        <div className='absolute inset-0 flex items-center justify-center'>
          <div className='w-64 aspect-[16/9] overflow-hidden relative'>
             <div ref={miniImgStripRef} className='absolute top-0 left-0 w-full'>
                {infiniteProjects.map((project, i) => (
                  <div key={i} className='w-full h-[250px] flex items-center justify-center'>
                    <img 
                      src={project.image} 
                      className='w-full h-full object-cover'
                    />
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div ref={textStripRef} className='absolute top-0 left-0 w-full h-full'>
          {infiniteProjects.map((project, i) => (
            <div 
              key={i} 
              ref={el => { textItemsRef.current[i] = el }}
              className='w-full h-[250px] p-8 flex flex-col justify-between text-black'
            >
              <div className='top-row flex justify-between items-start w-full'>
                <h1 className='p-name font-black text-4xl uppercase tracking-tighter leading-none'>{project.name}</h1>
                <p className='p-year font-bold text-xl'>{project.year}</p>
              </div>
              <div className='bottom-row flex justify-between items-end w-full'>
                <span className='p-num font-mono text-2xl text-zinc-300'>{( (i % projects.length) + 1).toString().padStart(2, '0')}</span>
                <p className='p-desc max-w-[250px] text-right font-medium leading-tight'>{project.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <div className='fixed bottom-8 left-1/2 -translate-x-1/2 text-white/30 font-mono text-[10px] uppercase tracking-[0.4em]'>
        Scroll
      </div>
    </div>
  )
}

export default App



