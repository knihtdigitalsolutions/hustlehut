import React from 'react';
import { Link } from 'react-router-dom';
interface NavLinkProps {
  linkTo: string;
  icon: React.ElementType;
  label: string;
  comingSoon?: boolean;
  onClick?: () => void;
}
export const NavLink: React.FC<NavLinkProps> = ({ linkTo, icon: Icon, label, comingSoon, onClick }) => (
  <Link to={linkTo} onClick={onClick} className="group relative cursor-pointer flex items-center gap-2 text-neutral-400 hover:text-amber-500 transition-colors py-2 md:py-0">
    <Icon size={18} />
    <span className="font-medium tracking-wide">{label}</span>
    {comingSoon && (
      <span className="text-[10px] bg-amber-500 text-black px-2 py-0.5 rounded-full font-bold ml-1">
        SOON
      </span>
    )}
  </Link>
);