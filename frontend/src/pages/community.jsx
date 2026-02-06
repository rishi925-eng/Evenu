import { FaUsers, FaComments, FaCalendarAlt, FaLightbulb, FaHandsHelping, FaStar } from 'react-icons/fa';

export default function Community() {
  const forums = [
    { title: 'New Host Q&A', icon: '❓', posts: 1234, members: 2500 },
    { title: 'Pricing Strategies', icon: '💰', posts: 890, members: 1800 },
    { title: 'Guest Management Tips', icon: '👥', posts: 1567, members: 3200 },
    { title: 'Marketing Your Space', icon: '📢', posts: 678, members: 1500 },
    { title: 'Tech & AI Features', icon: '🤖', posts: 445, members: 950 },
    { title: 'Success Stories', icon: '⭐', posts: 234, members: 1200 },
  ];

  const events = [
    {
      title: 'Monthly Host Meetup - Mumbai',
      date: 'Feb 15, 2026',
      time: '6:00 PM IST',
      attendees: 45,
      type: 'In-Person',
    },
    {
      title: 'Webinar: Maximizing Bookings',
      date: 'Feb 20, 2026',
      time: '7:00 PM IST',
      attendees: 120,
      type: 'Virtual',
    },
    {
      title: 'Host Workshop: Photography',
      date: 'Feb 25, 2026',
      time: '5:00 PM IST',
      attendees: 30,
      type: 'Virtual',
    },
  ];

  const topContributors = [
    { name: 'Priya M.', posts: 234, helpful: 567, badge: '🏆' },
    { name: 'Rahul S.', posts: 189, helpful: 445, badge: '⭐' },
    { name: 'Ananya K.', posts: 156, helpful: 389, badge: '⭐' },
    { name: 'Vikram P.', posts: 134, helpful: 321, badge: '💎' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaUsers className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Host Community</h1>
            <p className="text-xl text-white/90">Connect, learn, and grow with 5,000+ successful hosts.</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">5,000+</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">12K+</div>
              <div className="text-gray-600">Forum Posts</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">250+</div>
              <div className="text-gray-600">Events Held</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-gray-600">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Forums */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Discussion Forums</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {forums.map((forum, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 cursor-pointer">
                <div className="text-5xl mb-4">{forum.icon}</div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">{forum.title}</h3>
                <div className="flex justify-between text-sm text-gray-600">
                  <span><FaComments className="inline mr-1" />{forum.posts} posts</span>
                  <span><FaUsers className="inline mr-1" />{forum.members}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Upcoming Events</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {events.map((event, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-gray-600">
                      <span className="flex items-center gap-2">
                        <FaCalendarAlt className="text-primary-600" />
                        {event.date}
                      </span>
                      <span>{event.time}</span>
                      <span className="flex items-center gap-2">
                        <FaUsers className="text-primary-600" />
                        {event.attendees} attending
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="px-4 py-2 bg-primary-100 text-primary-600 rounded-lg font-semibold text-sm">
                      {event.type}
                    </span>
                    <button className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Contributors */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Top Contributors</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {topContributors.map((contributor, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 text-center">
                <div className="text-5xl mb-4">{contributor.badge}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">{contributor.name}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div>{contributor.posts} posts</div>
                  <div className="flex items-center justify-center gap-2">
                    <FaStar className="text-yellow-500" />
                    {contributor.helpful} helpful
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Community Benefits</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <FaLightbulb className="text-5xl text-primary-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-xl mb-3">Learn & Grow</h3>
              <p className="text-gray-600">Get expert advice from experienced hosts and industry professionals.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <FaHandsHelping className="text-5xl text-primary-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-xl mb-3">Support Network</h3>
              <p className="text-gray-600">Connect with hosts facing similar challenges and share solutions.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <FaStar className="text-5xl text-primary-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-xl mb-3">Exclusive Perks</h3>
              <p className="text-gray-600">Access premium resources, tools, and early feature releases.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Join the Community Today</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Connect with fellow hosts, share experiences, and grow your business together.
          </p>
          <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Join Now - It's Free
          </button>
        </div>
      </section>
    </div>
  );
}
