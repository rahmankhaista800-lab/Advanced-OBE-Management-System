import { NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { navItems } from '../data/mockData';
export default function Sidebar({ open, onClose }) {
  return <><div className={`sidebar-backdrop ${open?'show':''}`} onClick={onClose}/><aside className={`sidebar ${open?'sidebar-open':''}`}>
    <div className="brand"><div className="brand-mark">OBE</div><div><strong>OBE Portal</strong><small>Management System</small></div></div>
    <div className="nav-caption">WORKSPACE</div>
    <nav>{navItems.map(item=>{const Icon=Icons[item.icon]||Icons.Circle;return <NavLink key={item.path} to={item.path} end={item.path==='/'} onClick={onClose} className={({isActive})=>`nav-link ${isActive?'active':''}`}><Icon size={18}/><span>{item.label}</span></NavLink>})}</nav>
    <div className="sidebar-footer"><span className="status-dot"/> Department of Software Engineering</div>
  </aside></>;
}
