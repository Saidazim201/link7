import React from 'react'


const HeroSection = () => {
  return (
    <section className="bg-soft-beige">
      <div className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
            <span className="text-primary">Studying</span> <span className="text-indigo-900">Online is now</span> <br/> <span className="text-indigo-900">much easier</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-xl">
            Skillline is an interesting platform that will teach you in more an interactive way.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <button className="px-6 py-3 rounded-full bg-primary text-white font-semibold">Join for free</button>
            <button className="flex items-center gap-2 px-4 py-2 border rounded-full">
              {/* кнопка play */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M8 5v14l11-7L8 5z" fill="#3b82f6"/></svg>
              <span className="text-sm text-gray-600">Watch how it works</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="w-[320px] h-[420px] rounded-xl shadow-lg overflow-hidden relative bg-white flex items-center justify-center">
            <div className="text-gray-400">/* вставить img сюда */</div>
          </div>
        </div>
      </div>

      {/* декоративный волнообразный низ (можно сделать svg) */}
      <div className="w-full -mt-10">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none"><path d="M0,40 C360,120 1080,0 1440,80 L1440,0 L0,0 Z" fill="white" /></svg>
      </div>
    </section>
  )
}

export default HeroSection
