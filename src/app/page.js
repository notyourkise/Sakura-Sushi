'use client'

import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Video Background Hero Section */}
      <div className="relative h-screen w-full">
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
      </div>
      
      {/* Middle Navigation Section */}
      <div className="relative bg-black py-16">
        {/* Logo */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-wider">
            <span className="inline-block border-2 border-white px-6 py-2">匠</span>
          </h2>
          <p className="text-white text-sm tracking-widest mt-2">寿司</p>
        </div>
        
        {/* Navigation Menu */}
        <nav className="max-w-6xl mx-auto px-4">
          <ul className="flex flex-wrap justify-center items-center gap-8 md:gap-16 text-white">
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors duration-300 text-lg md:text-xl tracking-wider">
                匠の寿司
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors duration-300 text-lg md:text-xl tracking-wider">
                伝統
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors duration-300 text-lg md:text-xl tracking-wider">
                店舗案内
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors duration-300 text-lg md:text-xl tracking-wider">
                おまかせコース
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors duration-300 text-lg md:text-xl tracking-wider">
                ご予約
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors duration-300 text-lg md:text-xl tracking-wider">
                職人募集
              </a>
            </li>
          </ul>
        </nav>
        
        {/* Decorative elements for middle section */}
        <div className="absolute top-5 left-10 w-20 h-20 border border-gray-600 opacity-30 transform rotate-45"></div>
        <div className="absolute bottom-5 right-10 w-16 h-16 border border-gray-600 opacity-30 rounded-full"></div>
      </div>
      
      {/* Content Section */}
      <div className="relative bg-gradient-to-b from-black to-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
                      <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 tracking-wider">
              職人の技と、新鮮な味を
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
              創業以来受け継がれてきた匠の技。厳選された新鮮な魚介と、
              熟練の職人が握る至高の寿司をお楽しみください。一貫一貫に込められた想いと技術をご堪能ください。
            </p>
        </div>
        
        {/* More decorative elements */}
        <div className="absolute top-10 right-20 w-32 h-8 border border-blue-400 opacity-40 rounded-full"></div>
        <div className="absolute bottom-10 left-16 w-24 h-24 border border-green-400 opacity-30 transform rotate-12"></div>
      </div>
    </div>
  )
} 