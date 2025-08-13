import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4">
      <h2 className="font-bold mb-4">Sidebar</h2>
      <ul>
        <li className="mb-2"><a href="#" className="hover:underline">Link 1</a></li>
        <li className="mb-2"><a href="#" className="hover:underline">Link 2</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;