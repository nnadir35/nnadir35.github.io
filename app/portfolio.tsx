'use client'
import {useState,useEffect} from 'react'
import {motion} from 'framer-motion'
export default function Portfolio({project=''}:{project?:string}){
const [en,set]=useState(false)
useEffect(()=>{set(localStorage.lang==='en')},[])
useEffect(()=>{document.documentElement.lang=en?'en':'tr'},[en])
const t=(a:string,b:string)=>en?b:a
const works=[
{id:'gimek',name:'Gimek',logo:'g.webp',desc:t('İş ilanlarını haritada ve listede gösteren, başvurudan anlaşmaya kadar iletişimi uygulama içinde tutan hizmet pazaryeri.','A local services marketplace where people browse nearby jobs, apply and agree on the details in chat.'),role:t('Flutter ile iOS ve Android uygulamasını, NestJS ile API’yi ve Next.js ile yönetim panelini geliştirdim. SMS doğrulama, bildirimler ve uygulama içi satın alma akışlarını entegre ettim.','I built the iOS and Android app in Flutter, the NestJS API and the Next.js admin panel. I integrated SMS verification, push notifications and in-app purchases.'),pics:['list.webp','map.webp']},
{id:'finvero',name:'Finvero',logo:'f.png',desc:t('Çok şubeli işletmeler için nakit pozisyonunu, kredi ödemelerini ve şube performansını bir araya getiren finans paneli.','A financial dashboard for tracking cash, loan payments and branch performance across multiple locations.'),role:t('Finans ekibi verileri web panelinden giriyor. Yöneticiler aynı verileri mobilde takip ediyor. Hesaplamaları API’de topladım ve firma bazlı erişim kurallarını uyguladım. Ekranlarda örnek veriler kullanılıyor.','Finance teams enter data on the web and managers review it on mobile. I centralized calculations in the API and implemented company-level access controls. Screens use sample data.'),pics:['finance.png','mobile.png','credit.png']},
{id:'scenora',name:'Scenora AI',logo:'s.png',desc:t('Ürün fotoğrafları için reklam sahnesi hazırlama, görsel düzenleme ve ambalaj üzerinde logo önizleme stüdyosu.','A web studio for composing product scenes, editing images and previewing logos on packaging.'),role:t('Görsel işleme görevlerini Redis ve RQ ile arka planda çalışacak şekilde geliştirdim. Baskı alanı için OpenCV ile perspektif dönüşümü kullandım. Paneldeki örnek ürün ve reklam görsellerini portföy için ayrıca hazırladım.','I built background image jobs with Redis and RQ and used OpenCV to map graphics to print areas. The panel uses separately prepared product and campaign images.'),pics:['s05.png']}]
const github='https://github.com/nnadir35'
const email='nadiralkis35@gmail.com'
const screens=[
['list.webp',t('İlan listesi','Listings')],
['map.webp',t('Haritada keşif','Map search')],
['manage.webp',t('İlan yönetimi','Manage listings')],
['applications.webp',t('Başvuru takibi','Applications')],
['chat.webp',t('Mesajlaşma','Messaging')]]
const [slide,show]=useState(0)
const step=(n:number)=>show(i=>(i+n+screens.length)%screens.length)
const contributions=[
[t('Mobil uygulama','Mobile app'),t('Flutter ile iOS ve Android uygulamasını geliştirdim. Konum ve kategori filtrelerini hem haritaya hem ilan listesine bağladım. Kullanıcılar başvuru durumunu takip edip ilan sahibiyle uygulama içinde mesajlaşabiliyor.','I built the iOS and Android app in Flutter, with location and category filters for both map and list views. Applicants can track progress and message the person who posted the job.')],
[t('API ve bildirimler','API and notifications'),t('NestJS ve PostgreSQL ile ilan ve başvuru süreçlerini yöneten API’yi geliştirdim. Telefon doğrulaması için SMS, ilan ve bakiye güncellemeleri için Firebase bildirimleri ekledim.','I built the listings and applications API with NestJS and PostgreSQL, added SMS verification and integrated Firebase notifications for listing and balance updates.')],
[t('Satın alma ve bakiye','Purchases and balances'),t('Uygulama içi satın almaları sunucuda doğruladım. Aynı işlem tekrar iletildiğinde kullanıcıya ikinci kez kredi yüklenmesini önleyen kontroller ekledim.','I implemented server-side purchase verification and safeguards against crediting a user twice when a transaction is retried.')],
[t('Yönetim paneli','Admin dashboard'),t('Next.js panelinde yöneticilerin bakiye yüklemesini, ilanları gerekçe girerek iptal etmesini ve desteklenen uygulama sürümlerini yönetmesini sağladım. İptal gerekçesi ilgili kullanıcıya iletiliyor.','I built Next.js admin tools for balance top-ups, listing cancellations with reasons and app version management. Listing owners receive the cancellation reason.')],
[t('Yayın ve bakım','Release and maintenance'),t('API, web paneli, PostgreSQL ve Redis’i Docker Compose ile sunucuya kurdum. Caddy ile alan adı yönlendirmelerini yapılandırdım. App Store ve Google Play sürümlerini hazırlayıp yayın sürecini yönettim.','I deployed the API, dashboard, PostgreSQL and Redis with Docker Compose, configured routing with Caddy and managed App Store and Google Play releases.')]]

return <main><header className="flex items-center justify-between"><a href="/" className="name">Nadircan Alkış</a><nav className="flex items-center"><a href="/#work">{t('Projeler','Work')}</a><a className="techLink" href="/#technologies">{t('Teknolojiler','Tech stack')}</a><a href="#process">{t('Nasıl çalışıyorum?','How I work')}</a><button onClick={()=>{localStorage.lang=en?'tr':'en';set(!en)}}>{en?'TR':'EN'}</button><a className="blue" href="#contact">{t('İletişim','Contact')} ↗</a></nav></header>
{!project?<section className="hero"><div><h1>{t('Mobil uygulamalar','I build mobile apps')}<br/>{t('geliştiriyorum.','and web tools.')}</h1><p>{t('Ajanslar ve girişimler için mobil uygulamalar, web panelleri ve yapay zekâ entegrasyonları geliştiriyorum.','I work with agencies and startups on mobile apps, web dashboards and AI integrations.')}</p><a className="pill" href="#work">{t('Projelerim','View work')} ↓</a></div>
<aside><img src="/izmir.png" alt="İzmir, Kordon"/><div className="signature"><b>NA</b><div>Nadircan Alkış<small>İzmir, Türkiye</small></div></div></aside></section>:<a className="back" href="/#work">← {t('Tüm projeler','All projects')}</a>}
<div id="work">{works.filter(w=>!project||project===w.id).map(w=><article key={w.id}><section className={'feature '+w.id}><div className="info"><div className="flex items-center gap-4"><img src={'/'+w.logo} alt=""/><h2>{w.name}</h2></div><p>{w.desc}</p>
{!project&&<a className="blue more" href={'/'+w.id+'/'}>{t('Projeyi inceleyin','Explore project')} ↗</a>}</div>
{w.id==='scenora'?<Studio en={en}/>:<motion.div className="devices" whileHover={{y:-6}}>{w.id==='gimek'?w.pics.map(x=><div key={x} className="phone"><img src={'/'+x} alt={x==='list.webp'?t('İlan listesi','Listings'):t('Harita','Map')}/></div>):<><img className="screen" src={'/'+w.pics[0]} alt={w.name}/>{w.id==='finvero'&&<img className="mobile" src="/mobile.png" alt="Finvero mobile"/>}</>}</motion.div>}</section>
{project&&w.id==='gimek'&&<section className="case">
<div className="caseTop"><h2>{t('Uygulama ekranları','Inside the app')}</h2><div className="flex gap-3"><a className="pill" href="https://apps.apple.com/tr/app/id6821974897">App Store ↗</a><a className="pill" href="https://play.google.com/store/apps/details?id=com.gimek.app">Google Play ↗</a></div></div>
<div className="shots">{screens.map(([src,label],i)=><button key={src} aria-label={label} onClick={()=>{show(i);(document.getElementById('viewer') as HTMLDialogElement).showModal()}}><img src={'/'+src} alt={label}/>{label}</button>)}</div>
<dialog id="viewer" aria-label={t('Gimek ekranları','Gimek screens')} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}} onClick={e=>{if(e.currentTarget===e.target)e.currentTarget.close()}}>
<div className="viewerInner"><form method="dialog"><button aria-label={t('Kapat','Close')}>×</button></form><img src={'/'+screens[slide][0]} alt={screens[slide][1]}/><div className="flex justify-between items-center"><button aria-label={t('Önceki','Previous')} onClick={()=>step(-1)}>←</button><span aria-live="polite">{slide+1}/5 · {screens[slide][1]}</span><button aria-label={t('Sonraki','Next')} onClick={()=>step(1)}>→</button></div></div></dialog>
<h2>{t('Projede ne yaptım?','My contribution')}</h2>
{contributions.map(([title,body])=><div className="row" key={title}><h3>{title}</h3><p>{body}</p></div>)}</section>}
{project&&w.id!=='gimek'&&<section className="details"><h2>{t('Projede ne yaptım?','My contribution')}</h2><p>{w.role}</p>{w.id!=='scenora'&&<div className="gallery">{w.pics.map((x,i)=><a href={'/'+x} target="_blank" rel="noreferrer" key={x}><img src={'/'+x} alt={w.name+' '+(i+1)}/></a>)}</div>}</section>}</article>)}</div>
{!project&&<Technologies en={en}/>}
<Process en={en}/><footer id="contact"><div><h2>{t('Birlikte çalışalım.','Let’s work together.')}</h2><p>{t('Yeni bir proje ya da mevcut ekibinize destek için bana e-posta, WhatsApp veya LinkedIn üzerinden ulaşabilirsiniz.','Reach out by email, WhatsApp or LinkedIn about a new project or support for your team.')}</p></div>
<div className="reach"><a className="blue" href={'mailto:'+email+'?subject='+encodeURIComponent(t('Proje görüşmesi','Project inquiry')+(project?' — '+works.find(w=>w.id===project)?.name:''))}>{email} ↗</a><div className="contactLinks flex gap-5"><a className="pill whatsapp" href="https://wa.me/905308813568" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a className="pill linkedin" href="https://www.linkedin.com/in/nadircanalkis/">LinkedIn ↗</a><a className="pill github" href={github}>GitHub ↗</a></div></div></footer></main>}

function Studio({en}:{en:boolean}){
 const [zoom,toggle]=useState(false)
 const panel=<div className="scPanel">
  <img className="scBase" src="/s05.png" alt={en?'Scenora AI studio panel':'Scenora AI ürün stüdyosu paneli'}/>
  <img className="scOutput" src="/scene.png" alt="Velmora"/>
  <img className="scInput" src="/product.png" alt=""/>
  <img className="scMini" src="/product.png" alt=""/>
  <div className="scSelection"><img src="/product.png" alt=""/><b>Velmora Signature Gift Box</b><span>Ürün fotoğrafı · 3:2</span><div><strong>Sahne ayarları</strong><span>Ortam <b>Yılbaşı sofrası</b></span><span>Işık <b>Sıcak mum ışığı</b></span><span>Yüzey <b>Ceviz</b></span></div></div>
 </div>
 return <div className="studio">
 <button className="scOpen" aria-haspopup="dialog" aria-label={en?"View Scenora AI studio":"Scenora AI stüdyosunu inceleyin"} onClick={e=>e.currentTarget.parentElement?.querySelector('dialog')?.showModal()}>{panel}</button>
 <dialog className="scModal" aria-label="Scenora AI" onClose={()=>toggle(false)} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
 <div className="scTools"><b>Scenora AI</b><button onClick={()=>toggle(!zoom)}>{zoom?(en?'Fit':'Sığdır'):(en?'Zoom in':'Yakınlaştır')}</button><form method="dialog"><button aria-label={en?'Close':'Kapat'}>×</button></form></div>
 <div className="scScroll" key={String(zoom)}><div className={zoom?'scZoom':'scFit'}>{panel}</div></div>
 </dialog></div>
}

function Technologies({en}:{en:boolean}){
 const groups=[
 {title:en?'Mobile':'Mobil',items:['Flutter','Dart','Firebase','Google Maps'],path:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 3h4m-3 14h2'},
 {title:'Web',items:['React','Next.js','TypeScript','JavaScript','Tailwind CSS'],path:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 9h20M6 6.5h.1m3 0h.1M9 12l-2 2 2 2m6-4 2 2-2 2'},
 {title:en?'Backend & APIs':'Backend ve API',items:['Node.js','NestJS','Python','FastAPI','REST','OpenAPI','RQ'],path:'M4 3h16q2 0 2 2v4q0 1-2 1H4q-2 0-2-1V5q0-2 2-2Zm0 11h16q2 0 2 2v4q0 1-2 1H4q-2 0-2-1v-4q0-2 2-2ZM6 6.5h1m-1 11h1m5-7v3'},
 {title:en?'Databases':'Veritabanları',items:['PostgreSQL','PostGIS','Redis','ChromaDB'],path:'M4 5a8 3 0 1 0 16 0 8 3 0 1 0-16 0v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0'},
 {title:en?'AI & image processing':'Yapay zekâ ve görüntü işleme',items:['LLM','RAG','OpenCV','NumPy'],path:'M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6m-3-3h6'},
 {title:en?'Infrastructure & delivery':'Altyapı ve dağıtım',items:['Docker','Docker Compose','Linux','Git','Jenkins','Caddy','PM2'],path:'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5'}
 ]
 return <section id="technologies" aria-labelledby="techTitle">
 <h2 id="techTitle">{en?'Technologies I use':'Kullandığım teknolojiler'}</h2>
 <div className="techGrid">{groups.map(g=><div className="techGroup" key={g.title}>
 <h3><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={g.path}/></svg>{g.title}</h3>
 <ul>{g.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div></section>
}

function Process({en}:{en:boolean}){
 const steps=en?[
  ['Understanding your needs','We start with your goals, who will use the product and the problem you want to solve.'],
  ['Planning the work','We agree on what to build first. I recommend the technology and outline the steps to launch.'],
  ['Building together','I share working versions regularly so you can try them out and guide the next round of changes.'],
  ['Launch and support','I test the product, manage the release and help you resolve technical issues after launch.']
 ]:[
  ['Sizi dinliyorum','Önce hedeflerinizi konuşuyoruz. Ürünü kimlerin kullanacağını ve hangi sorunu çözmek istediğinizi birlikte netleştiriyoruz.'],
  ['Planlıyorum','Önce hangi özellikleri geliştireceğimize birlikte karar veriyoruz. Projeye uygun teknolojileri seçip çalışma planını hazırlıyorum.'],
  ['Geliştiriyorum','Çalışan sürümleri düzenli olarak sizinle paylaşıyorum. Deneyip görüşlerinizi ilettikçe ürünü birlikte şekillendiriyoruz.'],
  ['Yayına alıyorum','Testleri tamamlayıp ürünü yayına alıyorum. Yayından sonra da teknik sorunların çözümünde size destek oluyorum.']
 ]
 return <section className="process" id="process" aria-labelledby="process-title">
 <h2 id="process-title">{en?'How I work':'Nasıl çalışıyorum?'}</h2>
 <ol>{steps.map(([title,body],i)=><li key={i}><h3><span aria-hidden="true">0{i+1}</span>{title}</h3><p>{body}</p></li>)}</ol>
 <div className="agency"><strong>{en?'Working with agencies':'Ajanslarla iş birliği'}</strong><p>{en?'I can join your team as a developer under your agency’s brand. I follow your workflow and confidentiality requirements, and your team handles all client communication.':'Ajansınızın markası altında ekibinize yazılım desteği verebilirim. Çalışma düzeninize ve gizlilik kurallarınıza uyum sağlarım. Müşterinizle iletişimi siz yürütürsünüz.'}</p></div>
 </section>
}
