import React from 'react';
import { FaXTwitter } from 'react-icons/fa6';
import { motion } from 'framer-motion';

const TeamCard = ({ image, name, role, twitter }) => {
  return (
    <motion.div
      className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center transition hover:shadow-purple-200 hover:scale-[1.02] duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <img
        src={image}
        alt={name}
        className="w-24 h-24 object-cover rounded-full border-2 border-purple-400 mb-3"
      />
      <h4 className="text-lg font-semibold text-gray-900">{name}</h4>
      <p className="text-sm text-purple-600 mb-2">{role}</p>
      <a
        href={twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="text-purple-600 hover:text-purple-800 transition"
        aria-label={`Twitter profile of ${name}`}
      >
        <FaXTwitter size={18} />
      </a>
    </motion.div>
  );
};

export default TeamCard;
