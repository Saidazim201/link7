import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-indigo-900 text-white py-12 mt-12">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center">Sk</div>
            <div>
              <h3 className="font-semibold text-lg">Skillline</h3>
              <p className="text-sm text-indigo-200">Virtual Class for Zoom</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Subscribe to get our Newsletter</h4>
          <div className="mt-4 flex gap-2">
            <input placeholder="Your Email" className="px-4 py-2 rounded-l-md text-gray-800" />
            <button className="px-4 py-2 rounded-r-md bg-primary text-white">Subscribe</button>
          </div>
        </div>

        <div className="text-sm text-indigo-200 flex flex-col justify-end">
          <a className="hover:underline" href="#careers">Careers</a>
          <a className="hover:underline mt-2" href="#privacy">Privacy Policy</a>
          <a className="hover:underline mt-2" href="#terms">Terms & Conditions</a>
        </div>
      </div>

      <div className="text-center text-indigo-300 mt-8">
        © 2021 Class Technologies Inc.
      </div>
    </footer>
  )
}

export default Footer
