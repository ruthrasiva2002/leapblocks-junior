import React from 'react';
import { Pencil } from 'lucide-react';

export default function SpriteCard({ sprite, active, onClick }) {
    const label = sprite.name;
    const displayIcon = sprite.costumes?.default || "🐻";

    return (
        <div
            onClick={onClick}
            className={`sprite-card ${active ? 'active' : ''}`}
        >
            <div style={{ fontSize: "32px", lineHeight: "1" }}>{displayIcon}</div>
            <div style={{ fontSize: 12, marginTop: 4, fontWeight: active ? "bold" : "normal" }}>{label}</div>


        </div>
    );
}
