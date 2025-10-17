import React from 'react'

const ForCards = () => {
  return (
    <section className="py-10 bg-gray-50">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-white shadow-md p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold">FOR INSTRUCTORS</h3>
            <p className="mt-3 text-gray-600">Start a class today</p>
          </div>
          <div className="mt-6 h-40 rounded-md bg-gray-100 flex items-center justify-center">
            {/* вставить картинку сюда */}
            <div className="text-gray-400">/* img here */</div>
          </div>
        </div>

        <div className="rounded-2xl bg-white shadow-md p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold">FOR STUDENTS</h3>
            <p className="mt-3 text-gray-600">Enter access code</p>
          </div>
          <div className="mt-6 h-40 rounded-md bg-gray-100 flex items-center justify-center">
            {/* вставить картинку сюда */}
            <div className="text-gray-400">/* img here */</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ForCards

