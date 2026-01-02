import React from 'react';
import { Clapperboard, Camera } from 'lucide-react';

export default function SceneCard({ scene, active, onClick }) {
    return (
        <div
            onClick={onClick}
            className={`scene-card ${active ? 'active' : ''}`}
        >
            <div style={{ color: '#5B2D8B' }}><Clapperboard fill="currentColor" stroke="none" size={24} /></div>
            <div style={{ fontSize: 12, marginTop: 4, fontWeight: active ? "bold" : "normal" }}>{scene.name}</div>


            {/*
            <div className="sprite-icon" style={{ left: -8, right: 'auto' }}>
                🗑
            </div>
            */}
        </div>
    );
}
