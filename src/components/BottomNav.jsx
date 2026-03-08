import { NavLink } from 'react-router-dom';
import './BottomNav.css';

const tabs = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/learn', label: 'Learn', icon: '📖' },
    { path: '/flashcards', label: 'Cards', icon: '🃏' },
    { path: '/profile', label: 'Profile', icon: '👤' },
];

export default function BottomNav() {
    return (
        <nav className="bottom-nav">
            {tabs.map((tab) => (
                <NavLink
                    key={tab.path}
                    to={tab.path}
                    end={tab.path === '/'}
                    className={({ isActive }) =>
                        `bottom-nav-item ${isActive ? 'active' : ''}`
                    }
                >
                    <span className="bottom-nav-icon">{tab.icon}</span>
                    <span className="bottom-nav-label">{tab.label}</span>
                </NavLink>
            ))}
        </nav>
    );
}
