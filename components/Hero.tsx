import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-20 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-primary-50 via-white to-primary-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="relative h-32 w-32 md:h-40 md:w-40 lg:h-48 lg:w-48">
              <Image
                src="/logo.PNG"
                alt="TX Load Runners Logo"
                fill
                className="object-contain drop-shadow-lg"
                priority
                unoptimized
              />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            <span className="text-primary-700">TX</span> LOAD RUNNERS
          </h1>
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl md:text-3xl font-semibold text-primary-700 mb-8">
              At TX Load-Runners, Service is our motto!
            </p>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                Thank you for visiting our new Internet site. As an up-to-date
                business, we want to give you the opportunity to stay in touch
                with our company and our offers. A new content management system
                will enable us to always keep you up to date.
              </p>
              <p>
                At present, our web site is still under construction. We are
                making an effort to present you with our entire spectrum of
                offers as soon as possible.
              </p>
              <p>
                If you are not familiar with our company and your first contact
                with us is online: We would be pleased to hear from you! Please
                let us know what your needs and questions are, we will be more
                than happy to help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
