'use client'
import {useState,useRef,useEffect} from 'react'
import {ArrowUpRight,ArrowDown,ArrowLeft,ArrowRight,Play,Pause,Plus,Check,X,Menu} from 'lucide-react'
const projects=[
['Sun Club','Eyewear launch',1,1],['Pop!','Social campaign',2,0],['Overdrive','Performance ads',0,5],['Dew','Skincare editorial',6,2],['In Motion','Sports film',3,1],['Good Days','Brand identity',4,0],['Stacked','Food campaign',5,5],['Alpine Drive','Travel editorial',7,4],['Slow Ritual','Product education',8,3]
] as const
const services=[
['Social creatives','Build a recognisable feed with art direction, carousels and campaign graphics.','Visual identity · Posts · Carousels',1],
['Reels & video','Turn a product story into a short film, from the opening hook to the final cut.','Scripts · Editing · Motion graphics',0],
['SEO & content','Find the questions customers search for and build useful pages around them.','Technical audit · Keyword map · Articles',3],
['AI search & AEO','Make your expertise easy to understand with clearly sourced, direct answers.','Answer audit · FAQs · Structured data',8],
['Backlinks & PR','Pitch original brand stories to relevant editors and track earned coverage.','Publisher research · Outreach · Reporting',7],
['Digital marketing','Test campaign ideas across paid and organic channels, then refine the strongest ones.','Social strategy · Ad management · Analytics',2]
] as const
const quotes=[['Aditi Rao','Bengaluru','The team turned a folder of product shots into a month of posts that actually feel like us.'],['Arjun Mehta','Mumbai','They found the questions our buyers were asking and turned them into useful guides.'],['Simran Kaur','Delhi','One shoot gave us a launch film and a set of short reels for our festive collection.'],['Kavya Shah','Ahmedabad','We could review the designs and the copy together. That saved so many calls.']]
function Logo(){return <a className="logo" href="#" aria-label="ReachRatio"><img src="/logo.png" alt="ReachRatio"/></a>}
export default function Home(){
 const [index,setIndex]=useState(0),[active,setActive]=useState(0),[selected,setSelected]=useState<number[]>([]),[reference,setReference]=useState(''),[paused,pause]=useState(false),[menu,toggle]=useState(false),[status,setStatus]=useState(''),[film,setFilm]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null),start=useRef(0)
 const project=projects[index],service=services[active],sample=projects[service[3]]
 const move=(n:number)=>setIndex(i=>(i+n+projects.length)%projects.length)
 useEffect(()=>{if(film){const id=setInterval(()=>move(1),2800);return()=>clearInterval(id)}},[film])
 function pick(i:number){setActive(i);setSelected(s=>s.includes(i)?s.filter(v=>v!==i):[...s,i])}
 function open(i:number){setIndex(i);dialog.current?.showModal()}
 function useProject(){setReference(project[0]);setActive(project[3]);setSelected(s=>Array.from(new Set([...s,project[3]])));dialog.current?.close();location.hash='contact'}
 async function submit(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();const form=e.currentTarget;setStatus('Sending…')
 try{const response=await fetch('/api/enquire',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(form)),reference,services:selected.map(i=>services[i][0])})})
 if(!response.ok||!((await response.json()) as {ok?:boolean}).ok)throw Error()
 form.reset();setSelected([]);setReference('');setStatus('Your enquiry is in. We’ll reply by email.')}
 catch{setStatus('Couldn’t send your enquiry. Check the fields and try again.')}
 }
 return <div className={paused?'paused':''}>
 <header><Logo/><nav className={menu?'open':''} onClick={()=>toggle(false)}><a href="#services">Services</a><a href="#work">Our work</a><a href="#studio">Studio</a><a href="#voices">Testimonials</a></nav><a className="pill" href="#contact">Connect with us <ArrowUpRight/></a><button className="mobile" aria-label="Toggle menu" onClick={()=>toggle(!menu)}><Menu/></button></header>
 <main>
 <section className="hero">
 <div className="intro"><div className="tag"><i/> Creative & digital growth studio</div>
 <h1>Get seen.<br/><em>Stay seen.</em></h1>
 <p>We bring design, short-form video and search strategy together to get your brand in front of the right people.</p>
 <div className="actions"><a className="pill" href="#services">Pick what you need <ArrowDown/></a><button className="play" onClick={()=>{open(index);setFilm(true)}}><Play size={17} fill="currentColor"/>Showreel</button></div></div>
 <div className="stage" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=start.current-e.changedTouches[0].clientX;if(Math.abs(dx)>45)move(Math.sign(dx))}}>
 <div className="stack">{[2,1,0].map(n=>{const j=(index+n)%projects.length;return <button className={'poster layer'+n} key={j} onClick={()=>n?move(n):open(j)} aria-label={'View '+projects[j][0]}><img src={'/'+projects[j][2]+'.webp'} alt=""/><strong style={{fontSize:projects[j][0].length>9?"13cqw":"17cqw"}}>{projects[j][0]}</strong><span>Concept series / 0{j+1}</span></button>})}
 <div className="seal"><svg viewBox="0 0 120 120"><defs><path id="ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs><text><textPath href="#ring" textLength="281">REACHRATIO ✳ REACHRATIO ✳ </textPath></text></svg><span>✳</span></div></div>
 <div className="controls"><button aria-label="Previous project" onClick={()=>move(-1)}><ArrowLeft/></button><b>0{index+1} <small>/ 09</small></b><button aria-label="Next project" onClick={()=>move(1)}><ArrowRight/></button></div></div>
 </section>
 <aside><div className="run">{[0,1].map(k=><div key={k} aria-hidden={!!k}>{services.map(([n])=><span key={n}>✳ <b>{n}</b></span>)}</div>)}</div><button aria-label={paused?'Play motion':'Pause motion'} onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}</button></aside>
 <section id="services" className="block"><div className="tag">01 / Services</div><h2>Pick what you <em>need.</em></h2>
 <div className="chooser"><div><p>Tap a service to preview it and add it to your brief. Mix as many as you like.</p>
 <div className="chips">{services.map(([name],i)=><button key={name} aria-pressed={selected.includes(i)} onClick={()=>pick(i)}>{selected.includes(i)?<Check/>:<Plus/>}{name}</button>)}</div>
 <a className="pill" href="#contact">{selected.length?'Continue with '+selected.length+(selected.length===1?' service':' services'):'Help me choose'} <ArrowUpRight/></a></div>
 <div className={'sample color'+active} key={active}><img src={'/'+sample[2]+'.webp'} alt={sample[0]+' concept'}/><div><small>0{active+1} / 06</small><h3>{service[0]}</h3><p>{service[1]}</p><b>{service[2]}</b></div></div></div></section>
 <section id="work" className="block"><div className="tag">02 / Concept portfolio</div><h2>In our <em>reach.</em></h2><div className="grid">{projects.map(([title,type,img],i)=><button key={title} onClick={()=>open(i)}><img loading="lazy" src={'/'+img+'.webp'} alt=""/><span>{title}<ArrowUpRight/></span><small>{type}</small></button>)}</div></section>
 <section id="studio" className="block"><div className="tag">03 / The studio</div><h2>One brief. <em>One team.</em></h2><p>With 5+ years of industry experience, we connect the work people see in their feeds with what they find when they search. Start with a single reel or bring us the whole launch.</p></section>
 <section id="voices"><div className="tag">Illustrative testimonials · Sample quotes and fictional names</div>
 <div className="run">{[0,1].map(k=><div key={k} aria-hidden={!!k}>{quotes.map(([name,city,quote])=><article key={name}><p>“{quote}”</p><b>{name} · {city}</b></article>)}</div>)}</div>
 <button className="play" onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}{paused?'Resume':'Pause'} motion</button></section>
 <section className="block" id="contact"><div><div className="tag">04 / Get in touch</div><h2>Connect<br/><em>with us.</em></h2><p>Tell us what you’re working on. We’ll follow up by email with ideas and next steps.</p></div>
 <form onSubmit={submit}><label>Your name<input name="name" autoComplete="name" required maxLength={120}/></label><label>Email<input type="email" name="email" autoComplete="email" maxLength={254} required/></label><label>Brand or company (optional)<input name="brand" maxLength={120}/></label><input hidden name="website" tabIndex={-1}/>
 <div className="mini"><a href="#services">Edit services ↗</a>{selected.map(i=><button type="button" key={i} onClick={()=>pick(i)}>{services[i][0]} ×</button>)}{reference&&<button type="button" onClick={()=>setReference('')}>Reference · {reference} ×</button>}</div>
 <label>What do you have in mind?<textarea name="message" rows={4} required maxLength={2000}/></label><button className="pill" disabled={status==='Sending…'}>Send enquiry <ArrowUpRight/></button><div role="status">{status}</div></form></section>
 </main><footer><Logo/><a href="#">Back to top ↑</a></footer>
 <dialog ref={dialog} onClose={()=>setFilm(false)}><button className="close" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button><img key={index} className={film?'film':''} src={'/'+project[2]+'.webp'} alt={project[0]}/><div className="controls"><button aria-label="Previous" onClick={()=>move(-1)}><ArrowLeft/></button><strong>{project[0]}</strong><button aria-label="Next" onClick={()=>move(1)}><ArrowRight/></button></div><p>{project[1]} · Concept project</p><div className="actions"><button className="play" onClick={()=>setFilm(!film)}>{film?<Pause/>:<Play/>}{film?'Pause':'Play'}</button><button className="pill" onClick={useProject}>Use as reference ↗</button></div></dialog>
 </div>
}
