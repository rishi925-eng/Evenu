import { FaRocket, FaUsers, FaLaptop, FaHeart, FaBriefcase, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export default function Careers() {
  const benefits = [
    {
      icon: FaLaptop,
      title: 'Remote-First',
      description: 'Work from anywhere in India. Flexible hours and work-life balance.',
    },
    {
      icon: FaHeart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance for you and your family.',
    },
    {
      icon: FaRocket,
      title: 'Growth Opportunities',
      description: 'Learning budget, conferences, and career advancement programs.',
    },
    {
      icon: FaUsers,
      title: 'Great Team',
      description: 'Work with talented, passionate people who love what they do.',
    },
  ];

  const openings = [
    {
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'Remote (India)',
      type: 'Full-time',
      description: 'Build scalable web applications using React, Node.js, and PostgreSQL.',
    },
    {
      title: 'ML Engineer',
      department: 'AI/ML',
      location: 'Bangalore / Remote',
      type: 'Full-time',
      description: 'Develop and deploy machine learning models for pricing and risk detection.',
    },
    {
      title: 'Product Designer',
      department: 'Design',
      location: 'Remote (India)',
      type: 'Full-time',
      description: 'Create beautiful, intuitive user experiences for our platform.',
    },
    {
      title: 'Customer Success Manager',
      department: 'Customer Success',
      location: 'Mumbai / Remote',
      type: 'Full-time',
      description: 'Help hosts and guests succeed on our platform with exceptional support.',
    },
    {
      title: 'Content Marketing Specialist',
      department: 'Marketing',
      location: 'Remote (India)',
      type: 'Full-time',
      description: 'Create engaging content that tells our story and attracts users.',
    },
    {
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote (India)',
      type: 'Full-time',
      description: 'Manage infrastructure, CI/CD, and ensure platform reliability.',
    },
  ];

  const values = [
    '🚀 Innovation First - We embrace new technologies and ideas',
    '🤝 Customer Obsession - Our users drive every decision',
    '💪 Ownership - Take initiative and drive results',
    '🌱 Continuous Learning - Always growing and improving',
    '🎯 Impact - Make a difference in the event industry',
    '🤗 Inclusive Culture - Diverse perspectives make us stronger',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Our Team</h1>
            <p className="text-xl text-white/90 leading-relaxed mb-8">
              Help us revolutionize the event space industry with AI technology.
            </p>
            <a href="#openings" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              View Open Positions
            </a>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Evenuo?</h2>
            <p className="text-xl text-gray-600">Great benefits, amazing team, meaningful work</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-xl mb-6">
                  <benefit.icon className="text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-lg text-gray-700">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="openings" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600">Find your next role at Evenuo</p>
          </div>
          <div className="max-w-5xl mx-auto space-y-6">
            {openings.map((job, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-gray-600">
                      <span className="flex items-center gap-2">
                        <FaBriefcase className="text-primary-600" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-primary-600" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-2">
                        <FaClock className="text-primary-600" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <a href={`mailto:careers@evenuo.com?subject=Application for ${job.title}`} 
                     className="mt-4 md:mt-0 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors whitespace-nowrap">
                    Apply Now
                  </a>
                </div>
                <p className="text-gray-600">{job.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Hiring Process</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Apply</h3>
                <p className="text-gray-600 text-sm">Submit your application</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Screen</h3>
                <p className="text-gray-600 text-sm">Initial call with recruiter</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Interview</h3>
                <p className="text-gray-600 text-sm">Technical & team interviews</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Offer</h3>
                <p className="text-gray-600 text-sm">Welcome to the team!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Don't See the Right Role?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <a href="mailto:careers@evenuo.com" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Send General Application
          </a>
        </div>
      </section>
    </div>
  );
}
