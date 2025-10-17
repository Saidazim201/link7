import React from 'react'

const FeatureRow = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6 space-y-12">
        {/* Row 1 */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h4 className="text-xl font-bold text-indigo-900">Everything you can do in a physical classroom, you can do with Skillline</h4>
            <p className="mt-3 text-gray-600">School management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.</p>
            <a className="mt-4 inline-block text-primary underline" href="#learn">Learn more</a>
          </div>
          <div className="h-56 rounded-lg bg-gray-100 flex items-center justify-center">
            {/* вставить картинку/видео сюда */}
            <div className="text-gray-400">/* img/video here */</div>
          </div>
        </div>

        {/* Row 2: Tools */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="order-2 md:order-1">
            <div className="h-56 rounded-lg bg-gray-100 flex items-center justify-center">
              {/* вставить картинку сюда */}
              <div className="text-gray-400">/* img here */</div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h4 className="text-xl font-bold text-indigo-900">Tools For Teachers And Learners</h4>
            <p className="mt-3 text-gray-600">Class has a dynamic set of teaching tools built to be deployed and used during class. Teachers can handout assignments in real-time for students to complete and submit.</p>
          </div>
        </div>

        {/* Row 3: Assessments */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h4 className="text-xl font-bold text-indigo-900">Assessments, Quizzes, Tests</h4>
            <p className="mt-3 text-gray-600">Easily launch live assignments, quizzes, and tests. Student results are automatically entered in the online gradebook.</p>
          </div>
          <div className="h-56 rounded-lg bg-gray-100 flex items-center justify-center">
            {/* вставить картинку сюда */}
            <div className="text-gray-400">/* img here */</div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default FeatureRow
