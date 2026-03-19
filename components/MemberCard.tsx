// src/components/MemberCard.tsx
import React from 'react';

interface MemberProps {
  name: string;
  role: string;
  description: string;
}

export default function MemberCard({ name, role, description }: MemberProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
      <div className="w-16 h-16 bg-blue-100 rounded-full mb-4 flex items-center justify-center">
        <span className="text-2xl text-blue-600 font-bold">{name[0]}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-800">{name}</h3>
      <p className="text-sm text-orange-500 font-medium mb-2">{role}</p>
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}