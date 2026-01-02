import React from 'react';
import SpriteCard from './SpriteCard';
import SceneCard from './SceneCard';
import AddButton from './AddButton';
import { Play, Square, RotateCcw, ZoomIn, ZoomOut, Maximize } from 'lucide-react';

export default function RightPanel({
    children,
    sprites = [],
    scenes = [],
    currentSprite,
    currentScene,
    onSelectSprite,
    onAddSprite,
    onSelectScene,
    onAddScene,
    onGreenFlag,
    onStop,
    onZoomIn,
    onZoomOut,
    onZoomReset,
    onUndo,
    onRedo
}) {
    const spritePanelStyle = {
        height: "110px",
        background: "#fff",
        borderTop: "2px solid #ddd",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        gap: "10px",
        overflowX: "auto"
    };

    // Removed scenePanelStyle, using CSS class .scene-panel


    const controlBarStyle = {
        height: "70px",
        background: "#fff",
        borderTop: "2px solid #ddd",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        gap: "20px"
    };



    return (
        <div style={{ width: "40%", height: "100%", display: "flex", flexDirection: "column", borderLeft: "1px solid #ddd", overflow: "hidden", position: "relative" }}>

            {/* STAGE AREA */}
            <div style={{ flex: 1, position: "relative", display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden", background: "#f9f9f9" }}>
                {children}
            </div>

            {/* SPRITES PANEL (110px) */}
            <div style={spritePanelStyle} className='no-scrollbar'>
                {/* Order: Existing Sprites -> Add Button */}
                {sprites.map(sprite => (
                    <SpriteCard
                        key={sprite.id}
                        sprite={sprite}
                        active={sprite.id === currentSprite}
                        onClick={() => onSelectSprite(sprite.id)}
                    />
                ))}
                <AddButton onClick={onAddSprite} icon="➕" />
            </div>

            {/* SCENES PANEL (approx 80px) */}
            <div className='scene-panel no-scrollbar' style={{ height: "90px", borderTop: "2px solid #ddd" }}>
                {scenes.map(scene => (
                    <SceneCard
                        key={scene.id}
                        scene={scene}
                        active={scene.id === currentScene}
                        onClick={() => onSelectScene(scene.id)}
                    />
                ))}
                <AddButton onClick={onAddScene} icon="🎬" />
            </div>

            {/* CONTROL BAR (Floating) */}
            <div className="control-bar">
                <ControlLink onClick={onGreenFlag} icon={<Play fill="white" stroke="none" />} size="24px" className="green-flag" />
                <ControlLink onClick={onStop} icon={<Square fill="#FF4C4C" stroke="none" />} size="24px" />
                <div style={{ width: 1, height: 24, background: '#ddd' }}></div>
                <ControlLink onClick={onZoomReset} icon={<RotateCcw size={20} strokeWidth={2.5} />} size="24px" />
                <ControlLink onClick={onZoomIn} icon={<ZoomIn size={20} strokeWidth={2.5} />} size="24px" />
                <ControlLink onClick={onZoomOut} icon={<ZoomOut size={20} strokeWidth={2.5} />} size="24px" />
                <div style={{ width: 1, height: 24, background: '#ddd' }}></div>
                <ControlLink icon={<Maximize size={20} strokeWidth={2.5} />} size="24px" />
            </div>

        </div>
    );

}

const ControlLink = ({ onClick, icon, color = "black", size = "30px", className = "" }) => (
    <button className={`control-btn ${className}`} onClick={onClick} style={{ fontSize: size, color }}>
        {icon}
    </button>
);
