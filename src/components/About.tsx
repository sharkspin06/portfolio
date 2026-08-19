import { Briefcase, GraduationCap, Award } from 'lucide-react'

const About = () => {
  const roles = [
    {
      title: 'PROJECT TECHNICAL SPECIALIST II @ DOST-PHIVOLCS',
      description: 'Provide 24/7 technical support ensuring continuous system uptime. Monitor, maintain, and update web applications, frontend/backend scripts, and cloud services. Manage databases and servers, develop new features, and support early warning system protocols.',
      image: '/dynaslope.png'
    },
    {
      title: 'INTERN @ DEPARTMENT OF EDUCATION SDO SAN JOSE CITY',
      description: 'Assisted in developing and maintaining official websites for the SDO. Worked with a team to troubleshoot and improve site functionality. Gained practical experience in HTML, CSS, JavaScript, and PHP.',
      image: '/role1.png'
    }
  ]

  const timeline: { role: string; company: string }[] = []

  return (
    <section id="about" className="min-h-screen py-16 sm:py-20 px-6 sm:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <p className="text-xs sm:text-sm text-gray-400 uppercase tracking-widest mb-8 sm:mb-12 border-b border-gray-200 pb-4">
          ABOUT ME
        </p>

        {/* Expertise Option 2 - Three column grid */}
        <div className="mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 mb-12">
            Experience
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {roles.map((role, index) => (
              <div key={index} className="group space-y-4 p-6 rounded-xl hover:bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <div className="overflow-hidden rounded-lg mb-6">
                  <img 
                    src={role.image} 
                    alt={role.title}
                    className="w-full aspect-[4/3] object-cover rounded-lg transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                {/* Role title */}
                <h3 className="text-xs sm:text-sm font-bold text-navy-900 uppercase tracking-wide group-hover:text-blue-600 transition-colors duration-300">
                  {role.title}
                </h3>
                
                {/* Description */}
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Expertise Option 1 - Split layout with timeline */}
        <div className="mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 mb-12 hover:text-blue-600 transition-colors duration-300 cursor-default">
            About Me
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left column - Description */}
            <div className="space-y-8">
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                Information Technology graduate with practical experience in web development and systems development. Completed a Bachelor's degree in Information Technology Major in Systems Development.
              </p>
              
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-navy-900 uppercase tracking-wide mb-3 flex items-center gap-2 group">
                  <Briefcase size={16} className="text-navy-900 group-hover:text-blue-600 group-hover:scale-110 transition-all duration-300" />
                  EXPERIENCE
                </h4>
                
                <div className="mb-6">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3">
                    <strong>Project Technical Specialist II - Department of Science and Technology, Philippine Institute of Volcanology and Seismology (DOST-PHIVOLCS)</strong>
                  </p>
                  <ul className="text-sm sm:text-base text-gray-600 leading-relaxed space-y-2 list-disc list-inside">
                    <li>Provide 24/7 technical support to ensure continuous system uptime</li>
                    <li>Monitor, maintain, and update web applications, frontend/backend scripts, and cloud services</li>
                    <li>Manage databases and servers (local, web, and virtual machines), including backups and maintenance</li>
                    <li>Develop new features and maintain existing modules for applications</li>
                    <li>Perform regular software updates, dependency management, and system upgrades</li>
                    <li>Conduct user trainings and support implementation of early warning system protocols</li>
                  </ul>
                </div>

                <div className="mb-6">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3">
                    <strong>Freelancer - Programmer</strong><br />
                    2023 - Present
                  </p>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Offer programming services for developing software applications, and websites. Ranging from small-scale tasks like bug fixes or feature enhancements to large-scale projects such as building custom software from scratch.
                  </p>
                </div>
                
                <div>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3">
                    <strong>Department of Education Schools Division Office of San Jose City - Intern</strong>
                  </p>
                  <ul className="text-sm sm:text-base text-gray-600 leading-relaxed space-y-2 list-disc list-inside">
                    <li>Assisted in developing and maintaining official websites for the SDO</li>
                    <li>Worked with a team to troubleshoot and improve site functionality</li>
                    <li>Gained practical experience in HTML,   CSS, JavaScript, and PHP</li>
                  </ul>
                </div>
              </div>
              
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-navy-900 uppercase tracking-wide mb-3 flex items-center gap-2 group">
                  <GraduationCap size={16} className="text-navy-900 group-hover:text-blue-600 group-hover:scale-110 transition-all duration-300" />
                  EDUCATION
                </h4>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  <strong>Central Luzon State University</strong><br />
                  Bachelor of Science in Information Technology<br />
                  Major in Systems Development<br />
                  GPA: 1.78 | Graduated 2025
                </p>
              </div>
              
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-navy-900 uppercase tracking-wide mb-3 flex items-center gap-2 group">
                  <Award size={16} className="text-navy-900 group-hover:text-blue-600 group-hover:scale-110 transition-all duration-300" />
                  CERTIFICATIONS
                </h4>
                <div className="space-y-4">
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    <strong>AWS Cloud Practitioner Essentials</strong><br />
                    AWS Training & Certification | 2026
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    <strong>AI Engineer Bootcamp</strong><br />
                    Udemy | 2026
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    <strong>Computer Systems Servicing NC II</strong><br />
                    TESDA | 2019
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    <strong>AWS Cloud Skills with AWS Training and Certification</strong><br />
                    AWS Cloud Academy | 2023
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-navy-900 uppercase tracking-wide mb-3 flex items-center gap-2 group">
                  <Award size={16} className="text-navy-900 group-hover:text-blue-600 group-hover:scale-110 transition-all duration-300" />
                  LEADERSHIP & ACTIVITIES
                </h4>
                <div className="space-y-4">
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    <strong>Whitecloak LaunchPad Program - Participant</strong><br />
                    Whitecloak Technologies | 2025<br />
                    <span className="text-xs sm:text-sm">The Whitecloak LaunchPad is a competitive program for fresh graduates to fast-track their careers in software development.</span>
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    <strong>Layout Artist / Graphic Artist in Mass Media Committee</strong><br />
                    University Supreme Student Council | 2023
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - Timeline */}
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="text-right">
                  <h4 className="text-base sm:text-lg font-medium text-navy-900 mb-1">
                    {item.role}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {item.company}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
