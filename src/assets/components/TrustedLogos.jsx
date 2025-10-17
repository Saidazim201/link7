import React from 'react'

const TrustedLogos = () => {
  const logos = ['Google','Netflix','airbnb','amazon','facebook','Grab'] // только для примера
  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm text-gray-500 mb-6">Trusted by 5,000+ Companies Worldwide</p>
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {logos.map((l) => (
            <div key={l} className="w-24 h-8 flex items-center justify-center opacity-40">
              {/* вставить логотип сюда */}
              <span className="text-xs">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedLogos
