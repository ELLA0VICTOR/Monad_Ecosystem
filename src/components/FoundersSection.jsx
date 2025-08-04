import React from 'react';
import FounderCard from './FounderCard';
import { founders } from '../data/founder';

const FoundersSection = () => {
  return (
    <section id="founders" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-purple-800 mb-10">
          Meet the Founders
        </h2>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {founders.map((founder, index) => (
            <FounderCard
              key={index}
              name={founder.name}
              role={founder.role}
              twitter={founder.twitter}
              image={founder.image}
              bio={founder.bio}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoundersSection;
