import { getLevel, getNextLevel } from '../data/achievements';
import './XPBar.css';

export default function XPBar({ xp }) {
    const level = getLevel(xp);
    const next = getNextLevel(xp);
    const xpInLevel = xp - level.minXP;
    const xpNeeded = next ? next.minXP - level.minXP : 1;
    const pct = next ? Math.min((xpInLevel / xpNeeded) * 100, 100) : 100;

    return (
        <div className="xp-bar-wrapper">
            <div className="xp-bar-header">
                <span className="xp-bar-level">
                    {level.emoji} {level.name}
                </span>
                <span className="xp-bar-xp">{xp} XP</span>
            </div>
            <div className="xp-bar">
                <div
                    className="xp-bar-fill"
                    style={{ width: `${pct}%` }}
                />
            </div>
            {next && (
                <div className="xp-bar-next">
                    {xpInLevel}/{xpNeeded} XP to {next.emoji} {next.name}
                </div>
            )}
        </div>
    );
}
