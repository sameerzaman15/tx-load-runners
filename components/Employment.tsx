export default function Employment() {
  const positions = [
    {
      title: 'Drivers',
      description:
        'Join our team of professional drivers. We offer competitive pay, benefits, and a supportive work environment.',
      requirements: [
        'Valid CDL license',
        'Clean driving record',
        'Minimum 2 years experience',
        'Dedication to safety',
      ],
    },
    {
      title: 'Dispatchers',
      description:
        'Help coordinate our operations and ensure smooth logistics. Great communication skills and industry knowledge required.',
      requirements: [
        'Strong communication skills',
        'Logistics experience preferred',
        'Ability to work under pressure',
        'Customer service oriented',
      ],
    },
    {
      title: 'Sales Associates',
      description:
        'Build relationships with clients and grow our business. Perfect for outgoing individuals with a passion for sales.',
      requirements: [
        'Sales experience',
        'Excellent interpersonal skills',
        'Transportation industry knowledge',
        'Goal-oriented mindset',
      ],
    },
  ]

  return (
    <section
      id="employment"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Employment Opportunities
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
            Join the TX Load-Runners team and be part of a growing company
            committed to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {positions.map((position, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {position.title}
              </h3>
              <p className="text-gray-700 mb-4">{position.description}</p>
              <div className="mt-4">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Requirements:
                </h4>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {position.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-primary-600 rounded-lg p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">
            Interested in Joining Our Team?
          </h3>
          <p className="text-lg mb-6">
            We're always looking for talented individuals to join our growing
            team. Contact us to learn more about current opportunities.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-primary-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
