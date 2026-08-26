import { Users, Award, Lightbulb, Globe2 } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering world-class solutions with uncompromising quality standards.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Continuously pushing boundaries through research and cutting-edge technologies.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Building strong partnerships and fostering teamwork to achieve shared goals.',
    },
    {
      icon: Globe2,
      title: 'Impact',
      description: 'Creating meaningful solutions that make a real difference in the digital world.',
    },
  ];

  return (
    <section id="about" className="bg-white py-20 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* About Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#0D1B2A] mb-4">
            About INFORTECHMATICS HUB
          </h2>
          <p className="text-lg text-[#4A5568] max-w-3xl mx-auto leading-relaxed">
            INFORTECHMATICS HUB is a research-driven technology company specializing in 
            cybersecurity, artificial intelligence, stochastic modeling, and advanced digital systems. Founded on 
            the principles of innovation and security, we develop platforms and solutions that 
            protect digital identities, enhance privacy, and empower organizations to thrive in 
            an increasingly connected world.
          </p>
        </div>

        {/* Company Story */}
        <div className="bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9] border border-gray-200 rounded-xl p-8 mb-12 shadow-sm">
          <h3 className="text-2xl font-bold text-[#0D1B2A] mb-4">
            Our Story
          </h3>
          <p className="text-[#4A5568] leading-relaxed mb-4">
            Founded by a team of cybersecurity researchers, data scientists, and software engineers, 
            INFORTECHMATICS HUB emerged from the growing need for comprehensive, user-friendly 
            cybersecurity solutions that go beyond traditional approaches. Our multidisciplinary 
            expertise spans mathematical modelling, AI systems, and secure application development.
          </p>
          <p className="text-[#4A5568] leading-relaxed">
            Today, we serve organizations and individuals worldwide with our suite of platforms 
            including CyberSafe, Footprint Manager, and CyberAware, while continuing to push the 
            boundaries of what's possible in digital security and intelligence.
          </p>
        </div>

        {/* Core Values */}
        <div>
          <h3 className="text-2xl font-bold text-[#0D1B2A] text-center mb-8">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-200"
                >
                  <div className="w-12 h-12 bg-[#0B5D34]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-[#0B5D34]" />
                  </div>
                  <h4 className="text-lg font-bold text-[#0D1B2A] mb-2">
                    {value.title}
                  </h4>
                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
