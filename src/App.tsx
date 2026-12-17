import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, Share2, Github, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react'

const photos = {
  opening: 'https://cdn.phototourl.com/anon/2026-12-17-b16a4d7b-bc32-415d-9b12-e501efb1c544.jpg',
  portrait: 'https://cdn.phototourl.com/anon/2026-12-17-aaad903f-95fb-4123-a8d4-86e1064f651a.jpg',
  happy: 'https://cdn.phototourl.com/anon/2026-12-17-633593db-afaa-4c73-8a27-dc4803e0af57.jpg',
  mother: 'https://cdn.phototourl.com/anon/2026-12-17-ae5cf6a6-1765-432b-9d29-cb8b8f3cd4f4.jpg',
  family: 'https://cdn.phototourl.com/anon/2026-12-17-dfc05ab7-3851-460e-aef2-0696ba47ffd4.jpg',
  familyMust: 'https://cdn.phototourl.com/anon/2026-12-17-db94449b-7301-42fb-a5cc-047723db549b.jpg',
  extended: 'https://cdn.phototourl.com/anon/2026-12-17-5c616b9a-d905-4e64-9cc4-e722a501805b.jpg',
  brothers: 'https://cdn.phototourl.com/anon/2026-12-17-c73f53ff-a7ee-442c-b711-8dc1ed8aab08.jpg',
  nephew: 'https://cdn.phototourl.com/anon/2026-12-17-f1261f4c-f244-4e50-b04b-b1afc1e96abd.jpg',
  siblings: 'https://cdn.phototourl.com/anon/2026-12-17-d687b804-a31b-4684-b3f5-2a8cab3401d1.jpg',
  girlfriend: 'https://cdn.phototourl.com/anon/2026-12-17-c29ae264-ec34-40b9-8d8a-412262a3828e.jpg',
  girlfriend2: 'https://cdn.phototourl.com/anon/2026-12-17-76c20f6d-a580-40bb-965f-4abf7b4f8134.jpg',
  date: 'https://cdn.phototourl.com/anon/2026-12-17-57b03a91-9593-41a7-a59b-431bb3545ebe.jpg',
  together: 'https://cdn.phototourl.com/anon/2026-12-17-0e7a5a9e-ce27-402d-9fd5-16d3c245858f.jpg',
  friend: 'https://cdn.phototourl.com/anon/2026-12-17-aa8da477-e40f-4004-9775-7c785b75b20d.jpg',
  school: 'https://cdn.phototourl.com/anon/2026-12-17-9f6dc8ce-d26c-4a31-933b-4732409fef09.jpg',
  lunch: 'https://cdn.phototourl.com/anon/2026-12-17-c726aa5e-acda-461b-9559-cbaebdd68766.jpg',
  campus: 'https://cdn.phototourl.com/anon/2026-12-17-c6a9b910-2905-4b45-8ad8-060395ac1a0a.jpg',
  friends: 'https://cdn.phototourl.com/anon/2026-12-17-419fb52e-5c11-42f0-a5b5-1b036bd61a92.jpg',
  thoughtful: 'https://cdn.phototourl.com/anon/2026-12-17-15c586e7-6cb7-4afa-a5a5-00b81a9143bb.jpg',
  setup: 'https://cdn.phototourl.com/anon/2026-12-17-28600d43-09e0-4861-9928-1d5b2dcf0e1a.jpg',
  code: 'https://cdn.phototourl.com/anon/2026-12-17-ff79f052-8c1b-4e4a-b003-1de1f68fc252.png',
  github: 'https://cdn.phototourl.com/anon/2026-12-17-ddc6ea91-974d-401b-a005-f3a4c515b4a9.png',
  cloudflare: 'https://cdn.phototourl.com/anon/2026-12-17-684092b7-b0e6-4e9e-9114-3aa593109d27.png',
  topiq: 'https://cdn.phototourl.com/anon/2026-12-17-b6036255-a3b9-4cf4-a120-90f576b8f998.png',
  shee: 'https://cdn.phototourl.com/anon/2026-12-17-dea7a867-fd4a-4957-a31d-878c75c1de52.png',
  decor: 'https://cdn.phototourl.com/anon/2026-12-17-21b22e6a-e45c-4490-a970-986b3b895a03.png',
  agri: 'https://cdn.phototourl.com/anon/2026-12-17-b66eb14c-b4ba-4a83-a480-94c16115863b.png',
  david: 'https://cdn.phototourl.com/anon/2026-12-17-179d5c18-7a12-46a5-b5f2-bf6c4af8fd4d.png',
  ncpa: 'https://cdn.phototourl.com/anon/2026-12-17-a99e9efb-d9de-4ea5-8ff3-c960a0f9fd90.png',
  closing: 'https://cdn.phototourl.com/anon/2026-12-17-1c8622eb-a13f-4e4f-9705-069ff4859e64.jpg',
}

type Chapter = { eyebrow: string; title: string; accent?: string; body: string; image?: string; imageAlt?: string; layout?: string; images?: string[]; tag?: string; videos?: { title: string; src: string }[] }

const chapters: Chapter[] = [
  { eyebrow: '01 / THE BEGINNING', title: '2026.\nThe year I built.', accent: 'And became.', body: "One year. A thousand little moments. A few big firsts. And a version of me I hadn't met before.", image: photos.opening, imageAlt: 'Frank, at the beginning of the story', layout: 'cover' },
  { eyebrow: '02 / THE PERSON', title: 'More than\nthe screen.', body: "Before the websites, the ideas and the deadlines, there was just me. Laughing at ordinary things. Finding joy in small moments. Figuring life out as I went.", image: photos.happy, imageAlt: 'A happy moment' },
  { eyebrow: '03 / MY PEOPLE', title: 'My first\nkind of home.', body: "The people who knew me before any title, project or ambition. Family is the part of the story that never needed a launch announcement. These moments are the ones I want to keep.", image: photos.familyMust, imageAlt: 'A family moment', images: [photos.family, photos.mother, photos.extended, photos.brothers, photos.nephew, photos.siblings], layout: 'family', videos: [{ title: 'Frank with siblings · TikTok moments', src: 'https://www.image2url.com/r2/default/videos/1797500707761-e3b03a08-f3e4-4929-92eb-60618ce6aa70.mp4' }, { title: 'Frank with family', src: 'https://www.image2url.com/r2/default/videos/1797500782869-8796e0ea-5195-4435-8f39-83cdc525a47a.mp4' }] },
  { eyebrow: '04 / LOVE & LITTLE MOMENTS', title: 'A softer part\nof the story.', body: "Some of the best parts of a year don't need a milestone attached to them. Just time together, shared laughter, showing up, and having someone to make ordinary days feel a little less ordinary.", image: photos.girlfriend, imageAlt: 'A moment together', images: [photos.date, photos.together, photos.girlfriend2] },
  { eyebrow: '05 / STUDENT YEARS', title: 'Still a student.\nStill becoming.', body: "University life kept moving alongside everything else. Classes, lunch breaks, friends, plans and the occasional uncertainty about what comes next. Not every day was remarkable. That is part of what made the year real.", image: photos.campus, imageAlt: 'A university break', images: [photos.school, photos.lunch, photos.friends, photos.friend] },
  { eyebrow: '06 / THE THINKER', title: 'Somewhere\nbetween the plans.', body: "I spent a lot of time thinking about what could be. About independence, responsibility, the kind of life I want to build, and whether I was moving quickly enough. I learned that uncertainty can sit beside ambition.", image: photos.thoughtful, imageAlt: 'A reflective moment' },
  { eyebrow: '07 / THE OFFICE I HAD', title: 'A table.\nA laptop.\nA starting point.', body: "No fancy office. No dedicated workstation. Just my laptop, a sitting table, an internet connection, and ideas I refused to leave alone. This was enough to begin.", image: photos.setup, imageAlt: 'The actual sitting-table workspace', layout: 'setup', images: [photos.code, photos.github, photos.cloudflare] },
  { eyebrow: '08 / THE FIRSTS', title: 'Ideas became\nsomething real.', body: "The Agri-Tech Farm website was one of the first steps from learning and experimenting into building for someone else. Then I launched TopIQ Digital: a name, a direction, and a promise to take the work seriously.", image: photos.agri, imageAlt: 'Agri-Tech Farm website', images: [photos.topiq], tag: 'Agri-Tech Farm · TopIQ Digital' },
  { eyebrow: '09 / BIGGER RESPONSIBILITIES', title: 'Building for\nother people.', body: "Shee Actress became a major portfolio milestone: a website for an established creator and a chance to build something that represents a real personal brand. Decor Loft pushed me further into e-commerce, with a functioning online store and the systems behind it.", image: photos.shee, imageAlt: 'Shee Actress website', images: [photos.decor], tag: 'Shee Actress · Decor Loft' },
  { eyebrow: '10 / BEYOND EXPECTED', title: 'Thinking\nbigger.', body: "I also explored what digital experiences could look like in public leadership and civic life. The David Kamau MP and NCPA websites shown here are concept prototypes, not launched client projects. Still, they reminded me how far an idea can travel.", image: photos.david, imageAlt: 'David Kamau MP homepage concept', images: [photos.ncpa], tag: 'Concept prototypes · Not launched projects' },
  { eyebrow: '11 / LOOKING BACK', title: 'Not everything\nwas finished.', body: "There were mistakes, limited resources, unfinished plans and days when progress felt slower than I wanted. There were also people who showed up, things I never thought I could build, and moments that made me proud. I am learning to count all of it.", image: photos.portrait, imageAlt: 'Frank reflecting' },
  { eyebrow: '12 / THE NEXT CHAPTER', title: '2027.\nWe keep going.', accent: 'This is only the beginning.', body: "2026 wasn't just the year I built things. It was the year I became someone I hadn't met yet.\n\nFrank — Builder. Student. Dreamer. Still becoming.", image: photos.closing, imageAlt: 'Frank, looking ahead', layout: 'closing' },
]

function App() {
  const [active, setActive] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [musicOn, setMusicOn] = useState(false)
  const [setupRevealed, setSetupRevealed] = useState(false)
  const [filmPlaying, setFilmPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const galleryTouch = useRef(0)
  const chapter = chapters[active]
  const gallery = [chapter.image, ...(chapter.images || [])].filter(Boolean) as string[]
  const familyTimeline = active === 2 ? [
    { type: 'image' as const, src: gallery[0] },
    { type: 'video' as const, src: chapter.videos?.[0].src || '', title: chapter.videos?.[0].title || '' },
    ...gallery.slice(1).map(src => ({ type: 'image' as const, src })),
    { type: 'video' as const, src: chapter.videos?.[1].src || '', title: chapter.videos?.[1].title || '' },
  ] : []
  const isFamilyTimeline = active === 2
  const timelineLength = isFamilyTimeline ? familyTimeline.length : gallery.length
  const currentMedia = isFamilyTimeline ? familyTimeline[galleryIndex] : null
  const isPortfolioChapter = active >= 7 && active <= 9
  const firstImageDuration = isPortfolioChapter ? 10000 : 5000
  const moveGallery = (direction: number) => setGalleryIndex(v => (v + direction + timelineLength) % timelineLength)
  const progress = ((active + 1) / chapters.length) * 100
  const goToNextPortfolioChapter = () => setActive(current => Math.min(chapters.length - 1, current + 1))

  useEffect(() => { setGalleryIndex(0); setSetupRevealed(false) }, [active])
  useEffect(() => { if (active === 6 && galleryIndex !== 0) setSetupRevealed(false) }, [active, galleryIndex])

  useEffect(() => {
    if (!filmPlaying || isFamilyTimeline || isPortfolioChapter) return
    const timer = window.setTimeout(() => {
      setActive(current => {
        if (current >= chapters.length - 1) {
          setFilmPlaying(false)
          return current
        }
        return current + 1
      })
      setGalleryIndex(0)
    }, 10800)
    return () => window.clearTimeout(timer)
  }, [filmPlaying, active, isFamilyTimeline, isPortfolioChapter])

  useEffect(() => {
    if (!filmPlaying || timelineLength < 2) return
    if (isFamilyTimeline && currentMedia?.type === 'video') return
    const slideDuration = isPortfolioChapter ? 10000 : galleryIndex === 0 ? firstImageDuration : 3000
    const timer = window.setTimeout(() => {
      if (isPortfolioChapter && galleryIndex === timelineLength - 1) {
        if (active >= chapters.length - 1) setFilmPlaying(false)
        else goToNextPortfolioChapter()
        return
      }
      setGalleryIndex(current => (current + 1) % timelineLength)
    }, slideDuration)
    return () => window.clearTimeout(timer)
  }, [filmPlaying, active, timelineLength, isFamilyTimeline, galleryIndex, currentMedia?.type, firstImageDuration, isPortfolioChapter])

  const go = useCallback((index: number) => {
    setActive(Math.max(0, Math.min(chapters.length - 1, index)))
    setGalleryIndex(0)
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === ' ') { event.preventDefault(); setActive(v => Math.min(chapters.length - 1, v + 1)) }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); setActive(v => Math.max(0, v - 1)) }
      if (event.key === 'Home') setActive(0)
      if (event.key === 'End') setActive(chapters.length - 1)
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const share = async () => {
    const data = { title: '2026 — The Year I Built', text: 'A year of people, firsts, unfinished plans, and becoming.', url: window.location.href }
    if (navigator.share) { try { await navigator.share(data) } catch { /* share dismissed */ } }
    else { await navigator.clipboard?.writeText(window.location.href); alert('Link copied to clipboard.') }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !musicOn) return
    const target = isFamilyTimeline ? 0.12 : 0.42
    const fade = window.setInterval(() => {
      const difference = target - audio.volume
      if (Math.abs(difference) < 0.015) { audio.volume = target; window.clearInterval(fade) }
      else audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(difference) * 0.025))
    }, 50)
    return () => window.clearInterval(fade)
  }, [active, musicOn, isFamilyTimeline])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (musicOn) { audio.pause(); setMusicOn(false) }
    else { try { audio.volume = isFamilyTimeline ? 0.12 : 0.42; await audio.play(); setMusicOn(true) } catch { setMusicOn(false) } }
  }

  const startStory = () => {
    setFilmPlaying(true)
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.42
      audio.play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false))
    }
  }

  return (
    <main className="experience" data-scene={active}>
      <div className="topbar">
        <a className="wordmark" href="#" onClick={e => { e.preventDefault(); go(0) }}>F<span>.</span></a>
        <div className="top-meta"><span>AN INTERACTIVE YEAR IN REVIEW</span><span>A PERSONAL STORY · 2026</span></div>
        <button className="cinema-toggle" onClick={() => setFilmPlaying(v => !v)} aria-label={filmPlaying ? "Pause automatic story" : "Resume automatic story"}>{filmPlaying ? <Pause size={13}/> : <Play size={13}/>}<span>{filmPlaying ? "PAUSE FILM" : "PLAY FILM"}</span></button><button className={'music-toggle ' + (musicOn ? 'is-playing' : '')} onClick={toggleMusic}><span className="sound-bars"><i/><i/><i/><i/></span>{musicOn ? <Pause size={13}/> : <Play size={13}/>} <span>{musicOn ? 'PAUSE SCORE' : 'PLAY ORIGINAL SCORE'}</span></button><audio ref={audioRef} src="https://acute-jade-xnptaoly.edgeone.dev/" loop preload="auto" onCanPlay={() => {}} onError={() => { setMusicOn(false) }}/>
      </div>

      <div className="progress-track"><motion.div className="progress-fill" animate={{ width: progress + '%' }} transition={{ duration: .45 }}/></div>

      <nav className="chapter-nav" aria-label="Story chapters">
        <span className="chapter-count">{String(active + 1).padStart(2, '0')} <i>/</i> {String(chapters.length).padStart(2, '0')}</span>
        <button className="chapter-menu-button" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? 'CLOSE INDEX' : 'CHAPTER INDEX'} <span>+</span></button>
        <AnimatePresence>
          {menuOpen && <motion.div className="chapter-menu" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}>
            {chapters.map((item, i) => <button key={item.eyebrow} className={i === active ? 'selected' : ''} onClick={() => go(i)}><span>{String(i+1).padStart(2,'0')}</span>{item.eyebrow.split('/ ')[1]}</button>)}
          </motion.div>}
        </AnimatePresence>
      </nav>

      <AnimatePresence mode="wait">
        <motion.section key={active} className={'chapter ' + (chapter.layout || '')} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.48,ease:[.22,1,.36,1]}}>
          <div className="chapter-copy">
            <p className="eyebrow"><span className="eyebrow-dot"/> {chapter.eyebrow}</p>
            <h1>{chapter.title.split('\n').map((line, i) => <span key={i}>{line}{i < chapter.title.split('\n').length - 1 && <br/>}</span>)}</h1>
            {chapter.accent && <p className="accent-line">{chapter.accent}</p>}
            <p className="chapter-body">{chapter.body}</p>
            {chapter.tag && <p className="image-caption">{chapter.tag}</p>}
            <div className="chapter-actions">
              {active > 0 && <button className="previous-button" onClick={() => go(active - 1)}><ArrowLeft size={16}/> PREVIOUS</button>}
              {active < chapters.length - 1 ? <button className="next-button" onClick={active === 0 ? startStory : () => go(active + 1)}>{active === 0 ? 'START THE STORY' : 'NEXT CHAPTER'} <ArrowRight size={17}/></button> : <button className="next-button" onClick={() => go(0)}><RotateCcw size={16}/> REPLAY THE STORY</button>}
            </div>
            {active === 0 && <p className="scroll-hint"><ArrowDown size={13}/> OR USE THE ARROW KEYS TO EXPLORE</p>}
            {active === 11 && <div className="closing-links"><a href="https://www.topiqdigital.co.ke" target="_blank" rel="noreferrer">TOPIQ DIGITAL <ArrowUpRight size={14}/></a><button onClick={share}><Share2 size={14}/> SHARE THIS STORY</button><a href="https://github.com/chegefrank001-ui/2026-the-year-i-built" target="_blank" rel="noreferrer"><Github size={14}/> SOURCE</a></div>}
          </div>
          <div className="chapter-visual" onTouchStart={e => { galleryTouch.current = e.touches[0].clientX }} onTouchEnd={e => { const dx = e.changedTouches[0].clientX - galleryTouch.current; if (gallery.length > 1 && Math.abs(dx) > 38) moveGallery(dx < 0 ? 1 : -1) }}>
            <AnimatePresence mode="wait">{timelineLength > 0 && <motion.div key={galleryIndex + '-' + active} className="hero-image-wrap" initial={{opacity:0,scale:1.045,x:galleryIndex%2 ? 18 : -18}} animate={{opacity:1,scale:1,x:0}} exit={{opacity:0,scale:.975,x:-12}} transition={{duration:.48,ease:[.22,1,.36,1]}}>{isFamilyTimeline && currentMedia?.type === 'video' ? <video className="hero-video" key={currentMedia.src} src={currentMedia.src} title={currentMedia.title} controls autoPlay muted playsInline preload="auto" onEnded={() => { if (galleryIndex >= timelineLength - 1) go(active + 1); else setGalleryIndex(v => v + 1) }} onError={() => { if (galleryIndex >= timelineLength - 1) go(active + 1); else setGalleryIndex(v => v + 1) }} /> : <img className="hero-image" src={isFamilyTimeline ? currentMedia?.src : gallery[galleryIndex]} alt={galleryIndex === 0 ? chapter.imageAlt || '' : 'Additional story photograph ' + galleryIndex}/>}
              {chapter.layout === 'setup' && galleryIndex === 0 && <button type="button" className={'setup-reveal ' + (setupRevealed ? 'revealed' : '')} aria-pressed={setupRevealed} onClick={() => setSetupRevealed(value => !value)}><span className="setup-reveal-kicker">{setupRevealed ? 'THE PLACE WHERE IT BEGAN' : 'A SMALL BEGINNING'}</span><strong>{setupRevealed ? 'No fancy office. Just a place to start.' : 'Think you know where the work happened?'}</strong><span className="setup-reveal-action">{setupRevealed ? 'TAP TO CLOSE' : 'TAP THE PHOTO TO REVEAL'} <span aria-hidden="true">↗</span></span>{setupRevealed && <span className="setup-reveal-note">A laptop, a sitting table, an internet connection, and ideas I refused to leave alone.</span>}</button>}
            </motion.div>}</AnimatePresence>
            {timelineLength > 1 && <div className="gallery-controls"><button onClick={() => moveGallery(-1)} aria-label="Previous moment"><ChevronLeft size={18}/></button><span>{String(galleryIndex+1).padStart(2,'0')} <i>/</i> {String(timelineLength).padStart(2,'0')}</span><button onClick={() => moveGallery(1)} aria-label="Next moment"><ChevronRight size={18}/></button></div>}
            {timelineLength > 1 && <div className="gallery-progress">{Array.from({length: timelineLength}, (_,i) => i).map(i => <button key={i} aria-label={'Show moment '+(i+1)} className={i===galleryIndex?'active':''} onClick={() => setGalleryIndex(i)}/>)}</div>}
            {chapter.layout === 'setup' && <p className="visual-note">THE OFFICE I HAD <span>·</span> AND THE WORK THAT LEFT IT</p>}
          </div>
        </motion.section>
      </AnimatePresence>

      <div className={'film-progress ' + (filmPlaying ? 'running' : '')}><span/></div>
      <footer className="bottombar">
        <span>FRANK <i>—</i> STILL BECOMING</span>
        <div className="footer-controls">
          <button className="icon-button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous chapter"><ArrowLeft size={17}/></button>
          <div className="chapter-dots">{chapters.map((item, i) => <button key={item.eyebrow} aria-label={'Go to chapter ' + (i+1)} className={i === active ? 'active' : ''} onClick={() => go(i)}/>)}</div>
          <button className="icon-button" onClick={() => go(active + 1)} disabled={active === chapters.length - 1} aria-label="Next chapter"><ArrowRight size={17}/></button>
        </div>
        <span className="footer-right">MADE OF MOMENTS <b>✳</b></span>
      </footer>
    </main>
  )
}

export default App