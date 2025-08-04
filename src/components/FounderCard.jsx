import React from 'react';
import { FaXTwitter } from 'react-icons/fa6';
import { motion } from 'framer-motion';

const FounderCard = ({ image, name, role, bio, twitter }) => {
  return (
    <motion.div
      className="bg-white shadow-xl rounded-2xl p-6 flex flex-col items-center text-center transition hover:scale-[1.02] hover:shadow-purple-300 duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <img
        src={image}
        alt={name}
        className="w-28 h-28 object-cover rounded-full border-4 border-purple-500 mb-4"
      />
      <h3 className="text-xl font-bold text-gray-900">{name}</h3>
      <p className="text-purple-700 font-medium mb-2">{role}</p>
      <p className="text-gray-600 text-sm mb-4">{bio}</p>

      <a
        href={twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="text-purple-600 hover:text-purple-800 transition"
        aria-label={`Twitter profile of ${name}`}
      >
        <FaXTwitter size={22} />
      </a>
    </motion.div>
  );
};

export default FounderCard;
