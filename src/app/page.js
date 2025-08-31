'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import lottie from 'lottie-web'

export default function Home() {
  const [splashVisible, setSplashVisible] = useState(true)
  const lottieRef = useRef(null)
  const cornerAnimRef = useRef(null)
  const [navHidden, setNavHidden] = useState(false)
  const lastScrollYRef = useRef(0)
  const aboutTopRef = useRef(0)
  const [formSending, setFormSending] = useState(false)
  const [formStatus, setFormStatus] = useState(null) // 'ok' | 'error' | null

  useEffect(() => {
    // Lock scroll while splash is visible
    if (splashVisible) {
      const prev = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'

      // Load Lottie animation
      const anim = lottie.loadAnimation({
        container: lottieRef.current,
        renderer: 'svg',
        loop: false,
        autoplay: true,
        // Put your LottieFiles JSON in /public as splash.json OR replace with a URL
        path: '/sushi.json',
      })

      const hide = () => setSplashVisible(false)
      anim.addEventListener('complete', hide)

      // Fallback timeout in case complete doesn't fire
      const to = setTimeout(hide, 4000)

      return () => {
        clearTimeout(to)
        anim.removeEventListener('complete', hide)
        anim.destroy()
        document.documentElement.style.overflow = prev
      }
    }
  }, [splashVisible])

  // Init corner logo animation on hero (top-left)
  useEffect(() => {
    if (!cornerAnimRef.current) return
    const anim = lottie.loadAnimation({
      container: cornerAnimRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      // If your file name has a space, encode it as %20. Ensure the file exists in /public
      path: '/Koi%20loader.json',
    })
    return () => anim.destroy()
  }, [])

  // Hide navbar when scrolling down beyond intro (at/about section), show when scrolling up
  useEffect(() => {
    const aboutEl = document.getElementById('about')
    if (aboutEl) {
      aboutTopRef.current = aboutEl.offsetTop - 10 // small buffer
    }

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0
      const scrolledPastAbout = y >= aboutTopRef.current

      // Always show before reaching about
      if (!scrolledPastAbout) {
        if (navHidden) setNavHidden(false)
        lastScrollYRef.current = y
        return
      }

      const prev = lastScrollYRef.current
      const delta = y - prev
      // Apply a small threshold to avoid jitter
      if (delta > 4) {
        // scrolling down -> hide
        if (!navHidden) setNavHidden(true)
      } else if (delta < -4) {
        // scrolling up -> show
        if (navHidden) setNavHidden(false)
      }
      lastScrollYRef.current = y
    }

    // Initialize
    lastScrollYRef.current = window.scrollY || 0
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [navHidden])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Splash Overlay (first load) */}
      <div
        className={`fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 transition-opacity duration-700 ${
          splashVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!splashVisible}
      >
        <div className="w-[160px] h-[160px] md:w-[220px] md:h-[220px]" ref={lottieRef} />
        {/* Optional brand text under animation */}
        {/* <div className="absolute bottom-10 text-white/80 tracking-widest">寿司匠</div> */}
      </div>
      {/* Video Background Hero Section */}
  <div id="hero" className="relative h-screen w-full">
        {/* Video Background */}
        {/* Fallback background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black z-0"></div>
        
        <video
          className="absolute inset-0 w-full h-full object-cover z-10"
          autoPlay
          muted
          loop
          playsInline
          onError={(e) => console.log('Video error:', e)}
          onLoadStart={() => console.log('Video loading started')}
          onCanPlay={() => console.log('Video can play')}
          onLoadedData={() => console.log('Video data loaded')}
          onPlay={() => console.log('Video is playing!')}
        >
          <source src="/sushi-master.mp4" type="video/mp4" />
          <source src="/videoplayback.webm" type="video/webm" />
        </video>
        
        {/* Light overlay for better text readability - temporarily disabled */}
        {/* <div className="absolute inset-0 bg-black bg-opacity-10 z-20"></div> */}
        
        {/* Animated flowing organic elements */}
        <div className="absolute top-10 left-10 w-48 h-32 z-30 animate-[float_6s_ease-in-out_infinite]">
          <svg viewBox="0 0 200 120" className="w-full h-full opacity-70">
            <path
              d="M10,60 Q50,20 100,40 T190,60 Q150,100 100,80 T10,60"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2"
              className="animate-[breathe_4s_ease-in-out_infinite]"
            />
            <path
              d="M15,65 Q55,25 105,45 T195,65"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1"
              opacity="0.5"
              className="animate-[breathe_6s_ease-in-out_infinite_0.5s]"
            />
          </svg>
        </div>
        
        <div className="absolute top-20 right-16 w-40 h-40 z-30 animate-[float_8s_ease-in-out_infinite_1s]">
          <svg viewBox="0 0 160 160" className="w-full h-full opacity-60">
            <path
              d="M80,20 Q120,40 140,80 Q120,120 80,140 Q40,120 20,80 Q40,40 80,20"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
              className="animate-[spin_25s_linear_infinite]"
            />
            <path
              d="M80,40 Q100,60 120,80 Q100,100 80,120 Q60,100 40,80 Q60,60 80,40"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="1"
              opacity="0.5"
              className="animate-[spin_20s_linear_infinite_reverse]"
            />
          </svg>
        </div>
        
        <div className="absolute bottom-20 left-20 w-56 h-24 z-30 animate-[float_7s_ease-in-out_infinite_2s]">
          <svg viewBox="0 0 240 100" className="w-full h-full opacity-50">
            <path
              d="M20,50 Q80,10 140,30 Q200,50 220,80 Q180,90 120,70 Q60,50 20,50"
              fill="none"
              stroke="#ec4899"
              strokeWidth="2"
              className="animate-[breathe_5s_ease-in-out_infinite]"
            />
            <path
              d="M25,55 Q85,15 145,35 Q205,55 225,85"
              fill="none"
              stroke="#ec4899"
              strokeWidth="1"
              opacity="0.3"
              className="animate-[breathe_7s_ease-in-out_infinite_1s]"
            />
          </svg>
        </div>
        
        <div className="absolute bottom-32 right-10 w-44 h-44 z-30 animate-[float_9s_ease-in-out_infinite_3s]">
          <svg viewBox="0 0 180 180" className="w-full h-full opacity-60">
            <path
              d="M90,20 Q140,30 160,70 Q150,120 110,150 Q70,140 40,110 Q30,70 50,40 Q70,20 90,20"
              fill="none"
              stroke="#f97316"
              strokeWidth="2"
              className="animate-[breathe_8s_ease-in-out_infinite]"
            />
            <circle
              cx="90"
              cy="90"
              r="30"
              fill="none"
              stroke="#f97316"
              strokeWidth="1"
              opacity="0.3"
              className="animate-[pulse_4s_ease-in-out_infinite]"
            />
          </svg>
        </div>
        
        {/* Main title overlaid on video */}
        <div className="absolute inset-0 flex items-center justify-center z-40">
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-wider">
              寿司
            </h1>
            <div className="text-white text-lg md:text-xl tracking-widest">
              <p>新鮮な魚も</p>
              <p>職人の技も</p>
              <p>今日も明日も</p>
              <p className="text-red-400">寿司匠</p>
            </div>
          </div>
        </div>

        {/* Corner Lottie logo animation (top-left) */}
        <div className="absolute top-4 left-4 z-50 pointer-events-none">
          <div
            ref={cornerAnimRef}
            className="w-30 h-30 md:w-30 md:h-30 opacity-95"
            aria-hidden
          />
        </div>
      </div>
      
      {/* Navbar di bawah video (sticky) */}
  <nav className={`sticky top-0 z-50 -mt-12 md:-mt-16 bg-black/70 backdrop-blur supports-[backdrop-filter]:bg-black/50 transition-transform duration-300 ${navHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'}`}>
  <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4 md:gap-6">
    <a href="#hero" className="flex items-center gap-3 md:gap-4 flex-shrink-0" aria-label="Go to hero">
      <Image
        src="/logoo.png"
        alt="寿司匠ロゴ"
        width={68}
        height={68}
        className="w-30 h-35 md:w-30 md:h-35 object-contain"
        priority
      />
    </a>
    <div className="flex-1 flex justify-center">
      <ul className="flex items-center gap-6 md:gap-10 text-base md:text-lg tracking-wider font-medium whitespace-nowrap overflow-x-auto text-center">
        <li><a href="#about" className="hover:text-yellow-400">について</a></li>
        <li><a href="#about" className="hover:text-yellow-400">歴史</a></li>
        <li><a href="#shop" className="hover:text-yellow-400">買い物</a></li>
        <li><a href="#news" className="hover:text-yellow-400">消息</a></li>
        <li><a href="#faq" className="hover:text-yellow-400">よくある質問</a></li>
        <li><a href="#careers" className="hover:text-yellow-400">八雲で働く</a></li>
      </ul>
    </div>
    <div aria-hidden className="w-6 md:w-8 flex-shrink-0" />
  </div>
</nav>
      
    {/* Intro Section (after hero) */}
  <section id="intro" className="relative py-10 md:py-16 [background-image:url('/mount.png')] bg-cover bg-center bg-no-repeat md:bg-fixed">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-12 gap-8">
          {/* Left column: vertical heading + paragraphs */}
          <div className="md:col-span-6 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 overflow-hidden relative">
            {/* subtle texture corner */}
            <div className="absolute -left-8 -top-8 w-40 h-40 rounded-full bg-orange-200/25 blur-2xl pointer-events-none" />
            <div className="p-6 md:p-8 grid grid-cols-[auto,1fr] gap-6 items-start">
              <div className="hidden md:block">
                <div className="text-black/90 bg-white rounded-md px-2 py-3 [writing-mode:vertical-rl] rotate-180 tracking-widest text-sm shadow-sm">
                  旬を握り 心を添える。
                </div>
              </div>
              <div className="text-[15px] leading-7 text-white/90">
                <p className="mb-4" style={{ color: '#000' }}>
                  朝どれの魚を氷で締め、艶やかな酢が米一粒一粒にまとう。板場に立つ包丁は静かに歌い、香りはゆっくりと立ちのぼる。
                </p>
                <p className="mb-4" style={{ color: '#000' }}>
                  白身はきめ細かく、光物は凛として、赤身は熟れを待つ。握りに添える一仕事が、今日の一貫を特別にする。
                </p>
                <p style={{ color: '#000' }}>
                  気取らず、肩肘張らず。好きな時に好きなだけ。思い出すたび、もう一度食べたくなる寿司を。
                </p>
                <p className="mt-4 mb-4" style={{ color: '#000' }}>
                  創業は昭和四十九年。市場のそばの小さなカウンターから始まり、親子二代で受け継いだ手仕事と目利きで、町の毎日に寄り添ってきました。
                </p>
                <p style={{ color: '#000' }}>
                  屋号「寿司桜」は、咲き始めの桜のように旬を告げ、人の心をほっと温める一貫でありたい――そんな願いから名づけました。
                </p>
              </div>
            </div>
          </div>

          {/* Right column: big image top + diamond collage */}
          <div className="md:col-span-6">
            {/* Top large image */}
            <div className="relative aspect-[16/9] rounded-xl md:rounded-2xl overflow-hidden border border-white/10">
              <Image src="/sushi-hero.jpeg" alt="Assorted sushi" fill className="object-cover" priority />
            </div>
            {/* Speckled area with diamond collage */}
            <div className="mt-6 md:mt-8 rounded-xl md:rounded-2xl border border-white/10 p-8 bg-white/5 relative [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:12px_12px]">
              <div className="mx-auto w-[260px] md:w-[320px] rotate-45">
                <div className="grid grid-cols-2 gap-3">
                  {["/sushi-a.jpeg","/sushi-b.jpeg","/sushi-c.jpeg","/sushi-d.jpeg"].map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-md overflow-hidden border border-white/20">
                      <Image src={src} alt={`Sushi ${i+1}`} fill className="object-cover -rotate-45 scale-[1.5] transform-gpu will-change-transform" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

  {/* Content Section */}
  <div id="about" className="relative scroll-mt-28 md:scroll-mt-32 bg-gradient-to-b from-black to-gray-900 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white tracking-wider">
              職人の技と、新鮮な味を
            </h3>
            {/* Mobile title fallback */}
            <div className="mt-2 text-white font-extrabold text-3xl tracking-wider md:hidden">寿司桜</div>
          </div>

          {/* Vertical columns on desktop, horizontal stack on mobile */}
          <div className="mt-6 flex justify-center md:justify-center md:flex-row-reverse items-start gap-3 md:gap-4 text-gray-300">
            {/* Right-side big vertical title on desktop */}
            <div className="hidden md:block md:[writing-mode:vertical-rl] md:[text-orientation:mixed] text-white font-extrabold text-6xl md:text-7xl leading-none tracking-widest">
              寿司桜
            </div>
            <p className="text-center md:w-44 text-base md:text-xl leading-6 md:leading-8 md:[writing-mode:vertical-rl] md:[text-orientation:mixed] tracking-widest">
              創業以来受け継がれてきた匠の技。厳選された新鮮な魚介と、熟練の職人が握る至高の寿司をお楽しみください。一貫一貫に込められた想いと技術をご堪能ください。
            </p>
            <p className="text-center md:w-44 text-base md:text-xl leading-6 md:leading-8 md:[writing-mode:vertical-rl] md:[text-orientation:mixed] tracking-widest">
              朝に仕入れた魚を丁寧に下ろし、酢飯はその日の湿度で塩梅を変える。小さな違いを重ねて、同じ味を守ります。
            </p>
            <p className="text-center md:w-44 text-base md:text-xl leading-6 md:leading-8 md:[writing-mode:vertical-rl] md:[text-orientation:mixed] tracking-widest">
              季節が巡れば、皿の上も装いを変える。春の白身、夏の光物、秋の旨み、冬の脂。旬の移ろいを握りでどうぞ。
            </p>
            <p className="text-center md:w-44 text-base md:text-xl leading-6 md:leading-8 md:[writing-mode:vertical-rl] md:[text-orientation:mixed] tracking-widest">
              初めての方にも、通の方にも。肩の力を抜いて、好きなものを好きなだけ。ここは、日常に寄り添う一軒です。
            </p>
          </div>
        </div>
        
        {/* More decorative elements */}
        <div className="absolute top-10 right-20 w-32 h-8 border border-blue-400 opacity-40 rounded-full"></div>
        <div className="absolute bottom-10 left-16 w-24 h-24 border border-green-400 opacity-30 transform rotate-12"></div>
      </div>

      {/* Slicing Video Section (non-parallax) */}
      <section id="slicing" className="relative">
        <div className="relative w-full h-[70vh] md:h-[85vh]">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={(e) => console.log('Slicing video error:', e)}
          >
            <source src="/Sushi_Master_Slicing.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Top Menu Section */}
  <section id="shop" className="relative -mt-px pt-0 md:pt-6 pb-14 md:pb-20 text-black [background-image:url('/mount-bird.png')] bg-cover bg-center bg-no-repeat md:bg-fixed">
        {/* subtle deco shapes */}
        <div aria-hidden className="pointer-events-none absolute -left-10 top-10 w-72 h-72 rounded-full bg-yellow-300/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-10 -top-6 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-start">
          {/* Left: vertical menu list */}
          <div>
            <div className="flex gap-4 md:gap-6 overflow-x-auto md:flex-wrap md:justify-center py-2">
              {[
                '大トロ',
                '中トロ',
                '赤身',
                'サーモン',
                'ほたて',
                'うに',
                'いくら',
                '穴子',
              ].map((label, i) => (
                <div
                  key={label + i}
                  className="shrink-0 bg-white rounded-md border border-black/10 shadow-sm px-3 md:px-4 py-6 md:py-10 flex items-center justify-center h-64 md:h-80"
                >
                  <span className="[writing-mode:vertical-rl] [text-orientation:mixed] font-extrabold text-black text-xl md:text-2xl tracking-widest">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            {/* More button */}
            <div className="mt-8 flex justify-center">
              <button className="relative px-10 py-3 bg-white text-black tracking-widest border border-black/60 shadow-sm">
                もっと見る
              </button>
            </div>
          </div>

          {/* Right: vertical heading */}
          <div className="hidden md:flex flex-col items-end gap-4">
            <div className="[writing-mode:vertical-rl] [text-orientation:mixed] text-4xl md:text-5xl font-bold">
              お品書き
            </div>
            <div className="[writing-mode:vertical-rl] [text-orientation:mixed] text-gray-600">
              寿司桜のおすすめ。季節や仕入れで内容が変わります。
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="relative scroll-mt-28 md:scroll-mt-32 py-14 md:py-20 bg-gray-100 text-black [background-image:radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:12px_12px]">
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-12 gap-8">
          {/* Left: Form */}
          <div className="md:col-span-5 bg-white/80 backdrop-blur rounded-xl border border-black/10 p-6 md:p-8 shadow-sm">
            <h3 className="text-2xl font-bold mb-4 tracking-wider">お問い合わせ</h3>
            <form
        action="https://formspree.io/f/xeolkojl"
              method="POST"
              onSubmit={async (e) => {
                e.preventDefault()
                const formEl = e.currentTarget
                setFormStatus(null)
                setFormSending(true)
                const fd = new FormData(formEl)
                // Add a custom subject
                if (!fd.get('_subject')) fd.append('_subject', 'Pesan baru dari situs 寿司桜')
                // Ensure _replyto is set to user's email for reply-to header compatibility
                if (!fd.get('_replyto') && fd.get('email')) {
                  fd.append('_replyto', fd.get('email'))
                }
                try {
          const res = await fetch('https://formspree.io/f/xeolkojl', {
                    method: 'POST',
                    headers: { 'Accept': 'application/json' },
                    body: fd,
                  })
                  if (res.ok) {
                    setFormStatus('ok')
                    e.currentTarget.reset()
                  } else {
                    try {
                      const data = await res.json()
                      console.warn('Formspree error', data)
                    } catch {}
                    setFormStatus('error')
                    // Fallback to native submit (will navigate) if fetch fails
                    formEl?.submit()
                  }
                } catch (err) {
                  setFormStatus('error')
                  // Fallback to native submit on network errors
                  formEl?.submit()
                } finally {
                  setFormSending(false)
                }
              }}
              className="space-y-4"
            >
              {/* Honeypot for spam bots */}
              <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
              <div>
                <label className="block text-sm font-medium mb-1" htmlFor="name">Nama</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-md border border-black/20 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-black/30"
                  placeholder="Nama Anda"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-md border border-black/20 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-black/30"
                  placeholder="email@contoh.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" htmlFor="message">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-md border border-black/20 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-black/30 resize-none"
                  placeholder="Tulis pesan Anda di sini..."
                />
              </div>
              {/* Optional subject override */}
              <input type="hidden" name="_subject" value="Pesan baru dari situs 寿司桜" />
              {/* Optional redirect after success (set to your thanks page URL) */}
              {/* <input type="hidden" name="_next" value="https://domain-anda/terima-kasih" /> */}
              <div className="pt-2">
                <button type="submit" disabled={formSending} className="px-5 py-2.5 rounded-md bg-black text-white font-semibold tracking-wide hover:bg-black/90 disabled:opacity-60 disabled:cursor-not-allowed">
                  {formSending ? 'Mengirim…' : 'Kirim'}
                </button>
                {formStatus === 'ok' && (
                  <span className="ml-3 text-green-600 text-sm">Terkirim. Cek email Anda.</span>
                )}
                {formStatus === 'error' && (
                  <span className="ml-3 text-red-600 text-sm">Gagal mengirim. Coba lagi.</span>
                )}
              </div>
            </form>
          </div>

          {/* Right: Map */}
          <div className="md:col-span-7">
            <div className="relative w-full h-[360px] md:h-[520px] rounded-xl overflow-hidden border border-black/10 shadow">
              <iframe
                title="Google Map - 寿司桜"
                src="https://www.google.com/maps?q=%E3%81%94%E3%81%BE%E3%81%9D%E3%81%B0%E5%85%AB%E9%9B%B2%20%E6%9C%AD%E5%B9%8C%E5%9B%BD%E9%9A%9B%E3%83%93%E3%83%AB%E5%BA%97&hl=ja&z=16&output=embed"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm tracking-widest">
          © 2025 Sakura Sushi
        </div>
      </footer>

    </div>
  )
} 