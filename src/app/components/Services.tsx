import { FlaskConical, FunctionSquare, ShieldCheck, Cpu, Code, BarChart3 } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: FlaskConical,
      title: 'Research & Innovation',
      description: 'Cutting-edge research in cybersecurity, AI, and digital systems to drive technological advancement.',
    },
    {
      icon: FunctionSquare,
      title: 'Mathematical Modelling',
      description: 'Advanced computational modelling and simulation for complex problem-solving and optimization.',
    },
    {
      icon: ShieldCheck,
      title: 'Cybersecurity Solutions',
      description: 'Comprehensive security assessments, threat detection, and protection systems for digital infrastructure.',
    },
    {
      icon: Cpu,
      title: 'AI & Automation',
      description: 'Intelligent automation systems and machine learning solutions to enhance operational efficiency.',
    },
    {
      icon: Code,
      title: 'Web & Application Development',
      description: 'Full-stack development of scalable web and mobile applications with modern technologies.',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Advanced data analysis, visualization, and business intelligence solutions for informed decision-making.',
    },
  ];

  return (
    <section id="services" className="bg-[#F8FAFC] py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl font-semibold text-[#0B1F3A] text-center mb-12">
          Our Services
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[#4F46E5]/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#4F46E5]" />
                </div>
                <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
