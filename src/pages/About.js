import React from 'react';

function About() {
  const skills = [
    'React', 'React Native', 'JavaScript',
    'HTML/CSS', 'Tailwind CSS', 'Marketing',
    'Product Design', 'Git & GitHub',
  ];

  return (
    <section id="about" className="py-20 bg-white px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">About Me</h2>
        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-1">
            <p className="text-gray-600 text-lg leading-relaxed">
              I'm a Digital Media major at the University of Central Florida
              interested in product design and marketing. I am currently a CWEP
              intern for the University of Central Florida at Lockheed Martin.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mt-4">
              I enjoy building mobile apps and learning new technologies. Outside
              of school I'm interested in design, marketing strategy, and how
              technology shapes user experiences.
            </p>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-semibold mb-4">Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span key={skill} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;