import React from 'react';

interface MenuProps {
  items: { label: string; href: string }[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <ul className="flex space-x-4">
      {items.map((item, index) => (
        <li key={index}>
          <a href={item.href} className="text-sm font-medium text-gray-700 hover:text-gray-900">
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Menu;