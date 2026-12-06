import React from 'react';

const profile = {
  name: 'Aisyah Al Humaira',
  location: 'Pekanbaru, Indonesia',
  email: 'aisyahira1204@gmail.com',
  instagram: 'ichelical_',
  instagramUrl: 'https://www.instagram.com/ichelical_?dmpr=YWQwNGFvcW92Z3do',
  linkedinUrl: 'https://www.linkedin.com/in/maira-aisyah-116b53407?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  photo: '/images/profile.jpeg',
  secondPhoto: '/images/Profile02.jpeg',
};
const nav = [['about','About'],['focus','Career focus'],['journey','Journey'],['contact','Contact']];
const interests = [
  {number:'01', title:'Social media', subtitle:'Content & audience', description:'Interested in how brands communicate through social platforms and build connections with their audiences.', icon:'chat'},
  {number:'02', title:'Content writing', subtitle:'Language & storytelling', description:'Exploring how clear, engaging messages can turn ideas into content that people understand and remember.', icon:'pen'},
  {number:'03', title:'Marketing communication', subtitle:'People & messages', description:'Interested in learning how businesses communicate their value and connect with different customers.', icon:'megaphone'},
];
const strengths = [
  ['01','Clear communication','Explaining basic reading and writing activities to young learners.'],
  ['02','Adaptability','Responding to different needs and situations during daily classroom activities.'],
  ['03','Administrative support','Helping with everyday educational administration and keeping activities organized.'],
  ['04','Language studies','Developing language and translation knowledge through ongoing English Literature studies.'],
];

// English remains the default; only a valid saved preference is restored.
const translations = {
  "About": "Tentang",
  "Career focus": "Fokus karier",
  "Journey": "Perjalanan",
  "Contact": "Kontak",
  "Social media": "Media sosial",
  "Content & audience": "Konten & audiens",
  "Interested in how brands communicate through social platforms and build connections with their audiences.": "Tertarik mempelajari cara merek berkomunikasi melalui media sosial dan membangun hubungan dengan audiens.",
  "Content writing": "Penulisan konten",
  "Language & storytelling": "Bahasa & bercerita",
  "Exploring how clear, engaging messages can turn ideas into content that people understand and remember.": "Mempelajari cara menyampaikan ide melalui pesan yang jelas, menarik, dan mudah dipahami serta diingat.",
  "Marketing communication": "Komunikasi pemasaran",
  "People & messages": "Audiens & pesan",
  "Interested in learning how businesses communicate their value and connect with different customers.": "Tertarik mempelajari cara bisnis menyampaikan nilai produknya dan menjalin hubungan dengan berbagai pelanggan.",
  "Clear communication": "Komunikasi yang jelas",
  "Explaining basic reading and writing activities to young learners.": "Menjelaskan kegiatan dasar membaca dan menulis kepada anak usia dini.",
  "Adaptability": "Kemampuan beradaptasi",
  "Responding to different needs and situations during daily classroom activities.": "Menyesuaikan diri dengan berbagai kebutuhan dan situasi selama kegiatan kelas.",
  "Administrative support": "Dukungan administrasi",
  "Helping with everyday educational administration and keeping activities organized.": "Membantu administrasi pendidikan sehari-hari dan menjaga kegiatan tetap teratur.",
  "Language studies": "Studi bahasa",
  "Developing language and translation knowledge through ongoing English Literature studies.": "Mengembangkan pengetahuan bahasa dan penerjemahan melalui studi Sastra Inggris yang sedang ditempuh.",
  "Skip to content": "Lewati ke konten",
  "PERSONAL PORTFOLIO": "PORTOFOLIO PRIBADI",
  "Main navigation": "Navigasi utama",
  "Let's connect": "Mari terhubung",
  "Close navigation": "Tutup navigasi",
  "Open navigation": "Buka navigasi",
  "PORTFOLIO": "PORTOFOLIO",
  "A NEW CHAPTER": "BABAK BARU",
  "Connecting ideas": "Menghubungkan ide",
  "with ": "dengan ",
  "people.": "sesama.",
  "Aspiring Marketing Professional": "Calon profesional pemasaran",
  "English Literature Student": "Mahasiswa Sastra Inggris",
  "With a background in education and ongoing studies in language, I am exploring a new career direction in marketing, content and communication.": "Dengan latar belakang pendidikan dan studi bahasa yang sedang saya tempuh, saya mengeksplorasi arah karier baru di bidang pemasaran, konten, dan komunikasi.",
  "Explore my interests": "Lihat minat saya",
  "Get in touch": "Hubungi saya",
  "LEARN · CONNECT · GROW": "BELAJAR · TERHUBUNG · TUMBUH",
  "EDUCATION": "PENDIDIKAN",
  "LANGUAGE": "BAHASA",
  "COMMUNICATION": "KOMUNIKASI",
  "SCROLL TO EXPLORE": "GULIR UNTUK MENJELAJAHI",
  "A little about": "Sekilas tentang",
  "my story.": "kisah saya.",
  "I am Aisyah, an English Literature student with a focus on translation at Universitas Terbuka and a kindergarten teacher in Pekanbaru.": "Saya Aisyah, mahasiswa Sastra Inggris bidang penerjemahan di Universitas Terbuka sekaligus guru TK di Pekanbaru.",
  "My teaching experience involves explaining ideas, supporting children's learning and helping with classroom administration. I am now interested in applying that foundation to a new career in marketing and communication.": "Pengalaman mengajar saya mencakup menjelaskan ide, mendampingi pembelajaran anak, serta membantu administrasi kelas. Kini saya tertarik menerapkan pengalaman tersebut untuk memulai karier baru di bidang pemasaran dan komunikasi.",
  "From education": "Dari pendidikan",
  "to a new direction.": "menuju arah baru.",
  "ALWAYS LEARNING": "TERUS BELAJAR",
  "What I'm ": "Yang sedang saya ",
  "exploring.": "pelajari.",
  "Areas of marketing that interest me as I begin developing my skills in a new field.": "Bidang pemasaran yang menarik minat saya saat mulai mengembangkan kemampuan di bidang baru.",
  "INTEREST": "MINAT",
  "A learning direction for my next professional chapter.": "Arah pembelajaran untuk langkah karier saya berikutnya.",
  "What I": "Kemampuan yang",
  "bring.": "saya bawa.",
  "Experience from education and language studies that I can build on in a new professional environment.": "Pengalaman di bidang pendidikan dan studi bahasa yang dapat saya kembangkan dalam lingkungan profesional baru.",
  "The journey ": "Perjalanan ",
  "so far.": "sejauh ini.",
  "My actual background, experiences and ongoing studies.": "Latar belakang, pengalaman, dan pendidikan yang sedang saya tempuh.",
  "WORK EXPERIENCE": "PENGALAMAN KERJA",
  "2025 — PRESENT": "2025 — SEKARANG",
  "Kindergarten Teacher": "Guru TK",
  "Teach foundational reading and writing activities.": "Mengajarkan kegiatan dasar membaca dan menulis.",
  "Support children's daily needs, supervision and classroom activities.": "Mendampingi kebutuhan sehari-hari anak, pengawasan, dan kegiatan kelas.",
  "Assist with administration and maintain a comfortable learning environment.": "Membantu administrasi dan menjaga lingkungan belajar yang nyaman.",
  "ACADEMIC JOURNEY": "RIWAYAT PENDIDIKAN",
  "2024 — PRESENT": "2024 — SEKARANG",
  "English Literature": "Sastra Inggris",
  "Field of study: translation.": "Bidang studi: penerjemahan.",
  "Currently pursuing my studies while working as a teacher.": "Sedang menempuh pendidikan sambil bekerja sebagai guru.",
  "Degree in progress": "Sedang menempuh studi",
  "ORGANIZATIONAL EXPERIENCE": "PENGALAMAN ORGANISASI",
  "Student Council (OSIS)": "Organisasi Siswa Intra Sekolah (OSIS)",
  "Health division": "Bidang kesehatan",
  "Open to a": "Terbuka untuk",
  "new chapter.": "babak baru.",
  "Interested in entry-level opportunities in marketing and communication.": "Tertarik pada peluang karier tingkat pemula di bidang pemasaran dan komunikasi.",
  "Send me an email": "Kirim email",
  "EMAIL": "EMAIL",
  "INSTAGRAM": "INSTAGRAM",
  "LOCATION": "DOMISILI",
  "BACK TO TOP": "KEMBALI KE ATAS",
  "FIG. 01": "GBR. 01",
  "AISYAH / PERSONAL PORTRAIT": "AISYAH / FOTO PROFIL",
  "Photos unavailable": "Foto tidak tersedia",
  "Pause": "Jeda",
  "Resume": "Lanjutkan",
  "Portrait of Aisyah Al Humaira": "Foto profil Aisyah Al Humaira",
  "Website language": "Bahasa website",
  "View LinkedIn profile": "Lihat profil LinkedIn",
  "Aisyah Al Humaira — Marketing & Communication Portfolio": "Aisyah Al Humaira — Portofolio Pemasaran & Komunikasi",
  "Aisyah Al Humaira — English Literature student and educator exploring a career in marketing and communication.": "Aisyah Al Humaira — mahasiswa Sastra Inggris dan pendidik yang mengeksplorasi karier di bidang pemasaran dan komunikasi."
};
const translate = (lang, text) => lang === 'id' ? (translations[text] ?? text) : text;
function savedLanguage(){
  try { return localStorage.getItem('aisyah-language') === 'id' ? 'id' : 'en'; }
  catch { return 'en'; }
}

function Icon({name, size=22, ...props}) {
  const shapes = {
    arrow:<path d="M4 12h15m-6-6 6 6-6 6"/>, diagonal:<path d="M6 18 18 6M8 6h10v10"/>,
    menu:<path d="M4 7h16M4 12h16M4 17h16"/>, close:<path d="m6 6 12 12M18 6 6 18"/>,
    mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    instagram:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
    pin:<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    chat:<><path d="M20 15a3 3 0 0 1-3 3h-5l-5 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3Z"/><path d="M7 9h9M7 13h6"/></>,
    pen:<><path d="m4 20 4-1 12-12-3-3L5 16l-1 4Zm11-14 3 3M13 20h8"/></>,
    megaphone:<><path d="M3 10v4h5l11 5V5L8 10H3Zm5 4 2 6h3l-2-5M21 10v4"/></>,
    up:<path d="M12 20V4m-6 6 6-6 6 6"/>, down:<path d="M12 4v16m-6-6 6 6 6-6"/>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{shapes[name]}</svg>;
}
function Spark({className=''}) {return <svg className={'spark '+className} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0Q20 20 40 20Q20 20 20 40Q20 20 0 20Q20 20 20 0Z" fill="currentColor"/></svg>}
function Flower({className=''}) {return <svg className={'flower '+className} viewBox="0 0 100 100" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.4">{Array.from({length:8},(_,i)=><ellipse key={i} cx="50" cy="26" rx="10" ry="22" transform={`rotate(${45*i} 50 50)`}/>)}<circle cx="50" cy="50" r="7"/></g></svg>}
class Portrait extends React.Component {
  state = {
    first: 'loading', second: 'loading', paused: false,
    hidden: false, reducedMotion: false,
  };
  firstImage = null;
  secondImage = null;
  setFirstRef = image => {this.firstImage = image;};
  setSecondRef = image => {this.secondImage = image;};
  updateVisibility = () => this.setState({hidden: document.hidden});
  updateMotion = () => this.setState({reducedMotion: this.motionQuery.matches});
  setImageStatus = (key, status) => this.setState(state =>
    state[key] === status ? null : {[key]:status}
  );
  componentDidMount(){
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.updateMotion();
    this.updateVisibility();
    document.addEventListener('visibilitychange', this.updateVisibility);
    if(this.motionQuery.addEventListener) this.motionQuery.addEventListener('change', this.updateMotion);
    else this.motionQuery.addListener(this.updateMotion);
    // Cached images may be complete before the load event is handled.
    for(const [key, image] of [['first',this.firstImage],['second',this.secondImage]]){
      if(image?.complete) this.setImageStatus(key, image.naturalWidth ? 'ready' : 'failed');
    }
  }
  componentWillUnmount(){
    document.removeEventListener('visibilitychange', this.updateVisibility);
    if(this.motionQuery?.removeEventListener) this.motionQuery.removeEventListener('change', this.updateMotion);
    else this.motionQuery?.removeListener(this.updateMotion);
  }
  render(){
    const {first,second,paused,hidden,reducedMotion} = this.state;
    const t = text => translate(this.props.language, text);
    const ready = first === 'ready' && second === 'ready';
    const rotating = ready && !reducedMotion;
    const stopped = paused || hidden;
    const failed = first === 'failed' && second === 'failed';
    return <div className="portrait-area">
      <div className={'portrait-print'+(rotating?' is-rotating':'')+(stopped?' is-paused':'')}
        role="img" aria-label={t("Portrait of Aisyah Al Humaira")}>
        {first !== 'failed' && <img ref={this.setFirstRef} className={'portrait-photo portrait-first'+(first==='ready'?' is-ready':'')}
          src={profile.photo} alt="" fetchPriority="high" onLoad={()=>this.setImageStatus('first','ready')} onError={()=>this.setImageStatus('first','failed')}/>}
        {second !== 'failed' && <img ref={this.setSecondRef} className={'portrait-photo portrait-second'+(second==='ready'?' is-ready':'')+(first!=='ready'?' is-only-photo':'')}
          src={profile.secondPhoto} alt="" loading="eager" onLoad={()=>this.setImageStatus('second','ready')} onError={()=>this.setImageStatus('second','failed')}/>}
        {failed && <div className="photo-fallback"><span>AAH</span><small>{t("Photos unavailable")}</small></div>}
      </div>
      <div className="portrait-caption"><span>{t("FIG. 01")}</span><span>{t("AISYAH / PERSONAL PORTRAIT")}</span></div>
      <div className="portrait-controls">{rotating && <button type="button" className="portrait-toggle"
        onClick={()=>this.setState(state=>({paused:!state.paused}))}>
        {t(paused ? "Resume" : "Pause")}
      </button>}</div>
      <Flower className="portrait-flower"/>
      <svg className="portrait-orbit" viewBox="0 0 156 108" fill="none" aria-hidden="true"><path d="M9 75C40 13 118 4 140 40s-54 65-90 51c-21-9-10-27 15-27 33 0 54 28 63 34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="m115 97 14 1-1-13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>;
  }
}
export default class App extends React.Component {
  state = {menuOpen:false, language:savedLanguage()};
  applyLanguage = () => {
    const {language} = this.state;
    document.documentElement.lang = language;
    document.title = translate(language, 'Aisyah Al Humaira — Marketing & Communication Portfolio');
    document.querySelector('meta[name="description"]')?.setAttribute('content', translate(language, 'Aisyah Al Humaira — English Literature student and educator exploring a career in marketing and communication.'));
  };
  setLanguage = language => {
    if(language !== 'en' && language !== 'id') return;
    this.setState({language}, this.applyLanguage);
    try { localStorage.setItem('aisyah-language', language); } catch { /* still works without storage */ }
  };
  closeMenu = () => this.setState({menuOpen:false});
  onKey = e => {if(e.key==='Escape')this.closeMenu()};
  componentDidMount(){
    document.addEventListener('keydown',this.onKey);
    this.applyLanguage();
    if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      this.observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');this.observer.unobserve(entry.target)}}),{threshold:.08});
      document.querySelectorAll('[data-reveal]').forEach(el=>{el.classList.add('will-reveal');this.observer.observe(el)});
    }
  }
  componentWillUnmount(){document.removeEventListener('keydown',this.onKey);this.observer?.disconnect()}
  render(){
    const {language} = this.state;
    const t = text => translate(language, text);
    return <>
    <a className="skip-link" href="#main">{t("Skip to content")}</a>
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <a className="wordmark" href="#top" onClick={this.closeMenu}>aisyah<span>.</span><small>{t("PERSONAL PORTFOLIO")}</small></a>
        <nav id="site-nav" className={'site-nav'+(this.state.menuOpen?' is-open':'')} aria-label={t("Main navigation")}>
          {nav.map(([id,label])=><a key={id} href={'#'+id} onClick={this.closeMenu}>{t(label)}</a>)}
        </nav>
        <div className="header-actions">
        <div className="language-switch" role="group" aria-label={t("Website language")}>
          {['en','id'].map(lang => <button key={lang} type="button" lang={lang} aria-label={lang==='en'?'English':'Bahasa Indonesia'} aria-pressed={language===lang} onClick={()=>this.setLanguage(lang)}>{lang.toUpperCase()}</button>)}
        </div>
        <a className="header-cta" href="#contact">{t("Let's connect")} <Icon name="diagonal" size={15}/></a>
        <button className="menu-button" type="button" aria-controls="site-nav" aria-expanded={this.state.menuOpen} aria-label={t(this.state.menuOpen?'Close navigation':'Open navigation')} onClick={()=>this.setState(s=>({menuOpen:!s.menuOpen}))}><Icon name={this.state.menuOpen?'close':'menu'}/></button>
        </div>
      </div>
    </header>
    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">

        <div className="masthead"><h1 id="hero-title"><span className="visually-hidden">Aisyah Al Humaira — </span>{t("PORTFOLIO")}<span className="title-dot">.</span></h1><span className="name-script" aria-hidden="true">Aisyah Al Humaira</span><Spark className="mast-spark"/></div>
        <div className="hero-poster">
          <div className="poster-left"><Portrait language={language}/></div>
          <div className="poster-right">
            <div className="hero-index"><span className="status-dot"/> {t("A NEW CHAPTER")} <span>01 / 05</span></div>
            <h2>{t("Connecting ideas")}<br/>{t("with ")}<em>{t("people.")}</em></h2>
            <p className="hero-role">{t("Aspiring Marketing Professional")}<br/><span>{t("English Literature Student")}</span></p>
            <p className="hero-description">{t("With a background in education and ongoing studies in language, I am exploring a new career direction in marketing, content and communication.")}</p>
            <div className="hero-actions"><a href="#focus" className="button button-dark">{t("Explore my interests")} <Icon name="arrow" size={18}/></a><a href="#contact" className="underlink">{t("Get in touch")} <Icon name="diagonal" size={15}/></a></div>
            <span className="hero-location"><Icon name="pin" size={15}/> {profile.location}</span>
          </div>
          <div className="poster-side" aria-hidden="true">{t("LEARN · CONNECT · GROW")}</div>
        </div>
        <div className="hero-foot"><span>{t("EDUCATION")} <i/> {t("LANGUAGE")} <i/> {t("COMMUNICATION")}</span><a href="#about">{t("SCROLL TO EXPLORE")} <Icon name="down" size={15}/></a></div>
      </section>
      <section id="about" className="about-band" aria-labelledby="about-title">
        <div className="shell about-layout" data-reveal>
          <div><h2 id="about-title">{t("A little about")}<br/><em>{t("my story.")}</em></h2></div>
          <div className="about-text"><p>{t("I am Aisyah, an English Literature student with a focus on translation at Universitas Terbuka and a kindergarten teacher in Pekanbaru.")}</p><p>{t("My teaching experience involves explaining ideas, supporting children's learning and helping with classroom administration. I am now interested in applying that foundation to a new career in marketing and communication.")}</p></div>
          <div className="about-aside"><Flower/><span>{t("From education")}<br/>{t("to a new direction.")}</span><small>{t("ALWAYS LEARNING")}</small></div>
        </div>
      </section>
      <section id="focus" className="focus-section shell section-space" aria-labelledby="focus-title">
        <div className="section-intro" data-reveal><div><h2 id="focus-title">{t("What I'm ")}<em>{t("exploring.")}</em></h2></div><p>{t("Areas of marketing that interest me as I begin developing my skills in a new field.")}</p></div>
        <div className="interest-strip">{interests.map(item=><article className="interest" key={item.number} data-reveal><div className="interest-top"><span>{item.number} / {t("INTEREST")}</span><Icon name={item.icon} size={35}/></div><h3>{t(item.title)}</h3><span className="interest-subtitle">{t(item.subtitle)}</span><p>{t(item.description)}</p></article>)}</div>
        <p className="focus-note"><Spark/> {t("A learning direction for my next professional chapter.")}</p>
      </section>
      <section className="strength-band" id="strengths" aria-labelledby="strength-title">
        <div className="shell strength-layout">
          <div className="strength-intro" data-reveal><h2 id="strength-title">{t("What I")}<br/><em>{t("bring.")}</em></h2><p>{t("Experience from education and language studies that I can build on in a new professional environment.")}</p><Flower className="strength-flower"/></div>
          <div className="strength-list">{strengths.map(([n,title,description])=><article className="strength-row" key={n} data-reveal><span className="strength-n">{n}</span><h3>{t(title)}</h3><p>{t(description)}</p></article>)}</div>
        </div>
      </section>
      <section id="journey" className="journey shell section-space" aria-labelledby="journey-title">
        <div className="section-intro" data-reveal><div><h2 id="journey-title">{t("The journey ")}<em>{t("so far.")}</em></h2></div><p>{t("My actual background, experiences and ongoing studies.")}</p></div>
        <div className="journey-spread">
          <article className="journey-column experience" data-reveal><span className="journey-kicker">{t("WORK EXPERIENCE")}</span><div className="date">{t("2025 — PRESENT")}</div><h3>{t("Kindergarten Teacher")}</h3><p className="institution">TK Al Fursan</p><ul><li>{t("Teach foundational reading and writing activities.")}</li><li>{t("Support children's daily needs, supervision and classroom activities.")}</li><li>{t("Assist with administration and maintain a comfortable learning environment.")}</li></ul></article>
          <article className="journey-column education" data-reveal><span className="journey-kicker">{t("ACADEMIC JOURNEY")}</span><div className="date">{t("2024 — PRESENT")}</div><h3>{t("English Literature")}</h3><p className="institution">Universitas Terbuka</p><p>{t("Field of study: translation.")}</p><p>{t("Currently pursuing my studies while working as a teacher.")}</p><span className="study-note">{t("Degree in progress")}</span></article>
          <article className="journey-organization" data-reveal><span className="journey-kicker">{t("ORGANIZATIONAL EXPERIENCE")}</span><div><h3>{t("Student Council (OSIS)")}</h3><p>{t("Health division")}</p></div><Spark/></article>
        </div>
      </section>
      <section id="contact" className="contact-band" aria-labelledby="contact-title">
        <div className="shell contact-layout" data-reveal><div className="contact-main"><h2 id="contact-title">{t("Open to a")}<br/><em>{t("new chapter.")}</em><Spark/></h2><p>{t("Interested in entry-level opportunities in marketing and communication.")}</p><a className="button button-light" href={'mailto:'+profile.email}>{t("Send me an email")} <Icon name="diagonal" size={18}/></a></div><div className="contact-details"><a href={'mailto:'+profile.email}><Icon name="mail"/><span><small>{t("EMAIL")}</small><strong>{profile.email}</strong></span><Icon name="diagonal" size={16}/></a><a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer"><Icon name="instagram"/><span><small>{t("INSTAGRAM")}</small><strong>@{profile.instagram}</strong></span><Icon name="diagonal" size={16}/></a><a className="linkedin-link" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={t("View LinkedIn profile")}><span><small>LINKEDIN</small><strong>LinkedIn</strong></span><Icon name="diagonal" size={16}/></a><div><Icon name="pin"/><span><small>{t("LOCATION")}</small><strong>{profile.location}</strong></span></div></div><Flower className="contact-flower"/></div>
      </section>
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><a className="footer-name" href="#top">aisyah<span>.</span></a><span>© {new Date().getFullYear()} Aisyah Al Humaira</span><a href="#top" className="back-top">{t("BACK TO TOP")} <Icon name="up" size={15}/></a></div></footer>
  </>; }
}
