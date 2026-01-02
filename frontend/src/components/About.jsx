import React from 'react';
import { Code2, Database, Palette, Server } from 'lucide-react';
import { portfolioData } from '../data/mock';
import { Progress } from './ui/progress';

const About = () => {
  const { personal, skills } = portfolioData;

  const skillCategories = [
    { icon: Code2, name: 'Frontend', color: 'text-blue-600' },
    { icon: Server, name: 'Backend', color: 'text-green-600' },
    { icon: Database, name: 'Database', color: 'text-purple-600' },
    { icon: Palette, name: 'Styling', color: 'text-pink-600' }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div className="space-y-6">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {personal.bio}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {skillCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg hover:shadow-lg transition-shadow duration-300"
                  >
                    <Icon className={`h-8 w-8 ${category.color} mb-2`} />
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {category.name}
                    </h3>
                  </div>
                );
              })}
            </div>

            <div className="pt-6 space-y-2">
              <div className="flex items-center text-gray-700 dark:text-gray-300">
                <span className="font-semibold mr-2">Email:</span>
                <span>{personal.email}</span>
              </div>
              <div className="flex items-center text-gray-700 dark:text-gray-300">
                <span className="font-semibold mr-2">Location:</span>
                <span>{personal.location}</span>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Technical Skills
            </h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {skill.name}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {skill.level}%
                    </span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;