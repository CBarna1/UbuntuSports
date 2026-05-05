import React from 'react';
import SEO from '../components/SEO';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

const About: React.FC = () => {
  const teamMembers: TeamMember[] = [
    {
      name: 'Lindiwe Dlamini',
      role: 'Founder & Editor-in-Chief',
      bio: 'Sports journalist with 15 years experience covering African football',
    },
    {
      name: 'Kabelo Mthembu',
      role: 'Head of Content',
      bio: 'Passionate about SADC football development and grassroots initiatives',
    },
    {
      name: 'Amara Mensah',
      role: 'Technical Director',
      bio: 'Leading innovation in sports technology and digital platforms',
    },
    {
      name: 'Tafadzwa Ndlovu',
      role: 'Lead Analyst',
      bio: 'Expert in football statistics and performance metrics',
    },
  ];

  return (
    <>
      <SEO
        title="About UbuntuSports"
        description="Learn about UbuntuSports - your premier source for African sports coverage including football, athletics, basketball, rugby and more across the SADC region."
        keywords="about us, African sports news, SADC sports, sports coverage"
        url="/about"
        type="website"
      />
      <div className="min-h-screen pb-12">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-[#222] to-gray-900 text-white px-4 md:px-8 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About UbuntuSports</h1>
            <p className="text-lg text-gray-300 mb-6">
              Bringing African sports to the world, one story at a time.
            </p>
            <div className="bg-[#ffb300]/20 border-l-4 border-[#ffb300] p-4 rounded">
              <p className="text-gray-200">
                Founded in 2024, UbuntuSports is dedicated to providing comprehensive coverage of sports across the Southern African
                Development Community (SADC). We believe African sports deserve world-class coverage.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
          {/* Mission Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#222] mb-6">Our Mission</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-[#ffb300]">
                <h3 className="text-xl font-bold text-[#222] mb-3">Coverage</h3>
                <p className="text-gray-600">
                  Delivering timely, accurate, and comprehensive sports coverage from all SADC nations.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-[#ffb300]">
                <h3 className="text-xl font-bold text-[#222] mb-3">Community</h3>
                <p className="text-gray-600">
                  Building a vibrant community of sports enthusiasts and connecting African athletes with global audiences.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-[#ffb300]">
                <h3 className="text-xl font-bold text-[#222] mb-3">Excellence</h3>
                <p className="text-gray-600">
                  Maintaining the highest standards of journalism and sports analysis across all platforms.
                </p>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#222] mb-6">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-[#ffb300] rounded-full flex items-center justify-center mb-4">
                    <span className="text-[#222] font-bold text-lg">{member.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#222] mb-1">{member.name}</h3>
                  <p className="text-sm text-[#ffb300] font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Stats Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[#222] mb-6">By The Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-[#ffb300] to-yellow-500 p-6 rounded-lg text-white text-center">
                <p className="text-3xl font-bold">11</p>
                <p className="text-sm mt-2">SADC Countries Covered</p>
              </div>
              <div className="bg-gradient-to-br from-[#ffb300] to-yellow-500 p-6 rounded-lg text-white text-center">
                <p className="text-3xl font-bold">200+</p>
                <p className="text-sm mt-2">Monthly Articles</p>
              </div>
              <div className="bg-gradient-to-br from-[#ffb300] to-yellow-500 p-6 rounded-lg text-white text-center">
                <p className="text-3xl font-bold">50K+</p>
                <p className="text-sm mt-2">Active Readers</p>
              </div>
              <div className="bg-gradient-to-br from-[#ffb300] to-yellow-500 p-6 rounded-lg text-white text-center">
                <p className="text-3xl font-bold">24/7</p>
                <p className="text-sm mt-2">Live Coverage</p>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-[#222] mb-4">Get In Touch</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-[#222] mb-3">Contact Information</h3>
                <div className="space-y-3 text-gray-600">
                  <p><strong>Email:</strong> info@ubuntusports.com</p>
                  <p><strong>Phone:</strong> +27 (0) 21 555 0100</p>
                  <p><strong>Address:</strong> Johannesburg, South Africa</p>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-[#222] mb-3">Follow Us</h3>
                <div className="space-y-2 text-gray-600">
                  <p>📱 <strong>Twitter:</strong> @UbuntuSports</p>
                  <p>📘 <strong>Facebook:</strong> UbuntuSports</p>
                  <p>📷 <strong>Instagram:</strong> @ubuntusports_</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default About;
