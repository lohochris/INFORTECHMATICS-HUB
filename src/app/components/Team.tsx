import { Linkedin, Mail, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Team() {
  const teamMembers = [
    {
      name: 'Loho Christopher Dondo',
      role: 'CEO / Founder',
      bio: 'Visionary leader specializing in cybersecurity research, Software Engineering, Mathematical Modelling, Data Analytics, AI Automation and digital transformation strategies.',
      image: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NTQ1MDU2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://www.linkedin.com/in/lohochristopher/',
      email: 'loho@infortechmatics.com',
      github: 'https://github.com/lohochris',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Chief Technology Officer',
      bio: 'Expert in AI systems and automation with 15+ years in software architecture and development.',
      image: 'https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc1Mzk5NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://linkedin.com/in/sarah-mitchell',
      email: 'sarah@infortechmatics.com',
    },
    {
      name: 'David Chen',
      role: 'Head of Research & Innovation',
      bio: 'Leading cybersecurity researcher with expertise in threat intelligence and digital forensics.',
      image: 'https://images.unsplash.com/photo-1600896997793-b8ed3459a17f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNoJTIwZXhlY3V0aXZlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc1NDUwNTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://linkedin.com/in/david-chen',
      email: 'david@infortechmatics.com',
      github: 'https://github.com/david-chen',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Lead Data Scientist',
      bio: 'Mathematical modeling specialist focused on predictive analytics and machine learning solutions.',
      image: 'https://images.unsplash.com/photo-1747811854382-11025aa5180b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBlbmdpbmVlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NTQ1MDU2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://linkedin.com/in/emily-rodriguez',
      email: 'emily@infortechmatics.com',
    },
    {
      name: 'Michael Thompson',
      role: 'Senior Security Engineer',
      bio: 'Cybersecurity professional specializing in penetration testing and security infrastructure design.',
      image: 'https://images.unsplash.com/photo-1758685734511-4f49ce9a382b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzY2llbnRpc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzU0Mzk5MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://linkedin.com/in/michael-thompson',
      email: 'michael@infortechmatics.com',
      github: 'https://github.com/m-thompson',
    },
  ];

  return (
    <section id="team" className="bg-[#F8FAFC] py-20 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl font-extrabold text-[#0D1B2A] text-center mb-4">
          Leadership & Technical Team
        </h2>
        <p className="text-center text-[#4A5568] mb-12 max-w-2xl mx-auto">
          Meet the multidisciplinary engineers and researchers driving software development, security, and modeling at INFORTECHMATICS HUB.
        </p>

        {/* First Row: 3 members */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {teamMembers.slice(0, 3).map((member, index) => (
            <TeamCard key={index} member={member} />
          ))}
        </div>
        
        {/* Second Row: Centered */}
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {teamMembers.slice(3, 5).map((member, index) => (
            <div key={index + 3} className="md:w-1/3">
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member }: { member: any }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col group">
      <div className="aspect-square overflow-hidden relative">
        <ImageWithFallback
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-[#0D1B2A] mb-1">
          {member.name}
        </h3>
        <p className="text-sm text-[#0B5D34] mb-4 font-bold uppercase tracking-wider">
          {member.role}
        </p>
        <p className="text-sm text-[#4A5568] leading-relaxed mb-6 flex-grow">
          {member.bio}
        </p>
        
        <div className="flex gap-3 mt-auto pt-4 border-t border-gray-100">
          {/* Professional LinkedIn Link */}
          {member.linkedin && member.linkedin !== '#' && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-[#0B5D34] hover:text-white transition-all duration-300 text-gray-500 cursor-pointer shadow-sm"
              title={`View ${member.name}'s LinkedIn`}
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          
          {/* Functional Email Link */}
          <a
            href={`mailto:${member.email}?subject=Inquiry to Infortechmatics Hub`}
            className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-[#0B5D34] hover:text-white transition-all duration-300 text-gray-500 cursor-pointer shadow-sm"
            title={`Email ${member.name}`}
          >
            <Mail className="w-4 h-4" />
          </a>

          {/* Github Link */}
          {member.github && member.github !== '#' && (
            <a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-[#0B5D34] hover:text-white transition-all duration-300 text-gray-500 cursor-pointer shadow-sm"
              title={`View ${member.name}'s GitHub`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}