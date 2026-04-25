import React from 'react';
import exercise from '../assets/exercise.png';
import quiz from '../assets/quiz.png';
import marketing from '../assets/marketing.png';

const projects = [
  { title: 'Exercise Tracker App', description: 'A React Native mobile app for tracking workouts with a timer and stack navigation.', tech: ['React Native', 'Expo', 'React Navigation'], link: 'https://github.com/hemenwaym/ExercieTrackerApp', image: exercise },
  { title: 'Quiz App', description: 'A React Native quiz app with multiple choice, multiple answer, and true/false questions.', tech: ['React Native', 'Expo', 'React Navigation'], link: 'https://github.com/hemenwaym/QuizApp', image: quiz },
  { title: 'Marketing Campaign Project', description: 'A marketing campaign developed as part of my Marketing Minor with research and strategy presentation.', tech: ['Marketing Strategy', 'Research', 'Presentation'], link: 'https://drive.google.com/drive/folders/1tttz8gv3SNiNt6P_PJhygj7xpiMDTJ7C?usp=share_link', image: marketing },
];

function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-100 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="bg-white rounded-xl shadow p-6 flex flex-col justify-between">
              <div>
                <img src={project.image} alt={project.title} style={{ height: '200px', objectFit: 'contain', width: '100%', objectPosition: 'left' }} className="rounded-lg mb-4" />
                <h3 style={{ fontWeight: 'bold' }} className="text-xl mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
              <a href={project.link} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-sm font-medium">View Project</a>
              <hr className="mt-4 border-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
