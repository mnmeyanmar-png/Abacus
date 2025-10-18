
import React from 'react';
import { AbacusIcon } from './icons/AbacusIcon';

export const Header: React.FC = () => {
  return (
    <div className="p-4 border-b border-gray-700 flex items-center space-x-4">
      <AbacusIcon className="h-10 w-10 text-cyan-400" />
      <div>
        <h1 className="text-2xl font-bold text-white">ပေသီးသင်္ချာ</h1>
        <p className="text-sm text-gray-400">Abacus Lessons for Kids</p>
      </div>
    </div>
  );
};
