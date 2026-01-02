export default function defineLeapBlocks(Blockly, javascriptGenerator) {
    if (!Blockly || !javascriptGenerator) return;

    // Helper to get target code
    const getTarget = () => 'window.activeSpriteId || "teddy"';
    // Helper to inject wait and check execution state for immediate stop
    const wait = () => 'if(!window.isActive()) return;\nawait window.wait(0.5);\nif(!window.isActive()) return;\n';
    const yieldLoop = () => 'if(!window.isActive()) return;\nawait window.wait(0.01);\n'; // Faster wait for loop cycles

    // --- MOTION (Blue 210 -> #5FA8F5) ---

    // Helper for Vertical Junior Blocks (Icon Top, Dropdown Bottom)
    function juniorBlockBase(block, iconPath, fieldName, options) {
        // Row 1: Icon (Centered)
        block.appendDummyInput()
            .appendField(new Blockly.FieldImage(iconPath, 40, 40, "*"))
            .setAlign(Blockly.ALIGN_CENTRE);

        // Row 2: Dropdown Field (Centered)
        // options must be [[Label, Value], [Label, Value]]
        block.appendDummyInput()
            .appendField(new Blockly.FieldDropdown(options), fieldName)
            .setAlign(Blockly.ALIGN_CENTRE);

        block.setPreviousStatement(true);
        block.setNextStatement(true);
        block.setColour("#5FA8F5");
    }

    const MOVE_OPTIONS = [["1", "1"], ["2", "2"], ["3", "3"]];
    const TURN_OPTIONS = [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["6", "6"], ["12", "12"]];

    Blockly.Blocks['move_right'] = {
        init: function () {
            juniorBlockBase(this, "/icons/right.svg", "STEPS", MOVE_OPTIONS);
        }
    };
    javascriptGenerator.forBlock['move_right'] = (block) => {
        const steps = block.getFieldValue("STEPS");
        return `moveForward(${getTarget()}, ${steps});\n${wait()}`;
    };

    Blockly.Blocks['move_left'] = {
        init: function () {
            juniorBlockBase(this, "/icons/left.svg", "STEPS", MOVE_OPTIONS);
        }
    };
    javascriptGenerator.forBlock['move_left'] = (block) => {
        const steps = block.getFieldValue("STEPS");
        return `moveBackward(${getTarget()}, ${steps});\n${wait()}`;
    };

    Blockly.Blocks['move_up'] = {
        init: function () {
            juniorBlockBase(this, "/icons/up.svg", "STEPS", MOVE_OPTIONS);
        }
    };
    javascriptGenerator.forBlock['move_up'] = (block) => {
        const steps = block.getFieldValue("STEPS");
        return `moveUp(${getTarget()}, ${steps});\n${wait()}`;
    };

    Blockly.Blocks['move_down'] = {
        init: function () {
            juniorBlockBase(this, "/icons/down.svg", "STEPS", MOVE_OPTIONS);
        }
    };
    javascriptGenerator.forBlock['move_down'] = (block) => {
        const steps = block.getFieldValue("STEPS");
        return `moveDown(${getTarget()}, ${steps});\n${wait()}`;
    };

    Blockly.Blocks['turn_right'] = {
        init: function () {
            juniorBlockBase(this, "/icons/turn-right.svg", "TIMES", TURN_OPTIONS);
        }
    };
    javascriptGenerator.forBlock['turn_right'] = (block) => {
        const times = block.getFieldValue("TIMES");
        return `turnRight(${getTarget()}, ${times});\n${wait()}`;
    };

    Blockly.Blocks['turn_left'] = {
        init: function () {
            juniorBlockBase(this, "/icons/turn-left.svg", "TIMES", TURN_OPTIONS);
        }
    };
    javascriptGenerator.forBlock['turn_left'] = (block) => {
        const times = block.getFieldValue("TIMES");
        return `turnLeft(${getTarget()}, ${times});\n${wait()}`;
    };

    Blockly.Blocks['jump'] = {
        init: function () {
            juniorBlockBase(this, "/icons/up.svg", "TIMES", [["1", "1"], ["2", "2"], ["3", "3"]]);
        }
    };
    javascriptGenerator.forBlock['jump'] = (block) => {
        const times = block.getFieldValue("TIMES");
        return `jump(${getTarget()}, ${times});\n${wait()}`;
    };

    Blockly.Blocks['run'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/right.svg", 20, 20, "*")).appendField("Run"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(210); } };
    javascriptGenerator.forBlock['run'] = () => `run(${getTarget()});\n${wait()}`;

    Blockly.Blocks['findout'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/compass.svg", 20, 20, "*")).appendField("Findout"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(210); } };
    javascriptGenerator.forBlock['findout'] = () => `findout(${getTarget()});\n${wait()}`;

    Blockly.Blocks['go_to_location'] = {
        init: function () {
            this.appendDummyInput()
                .appendField(new Blockly.FieldImage("/icons/compass.svg", 40, 40, "*")) // Map pin icon? Using compass for now
                .setAlign(Blockly.ALIGN_CENTRE);
            this.appendDummyInput()
                .appendField("Go to")
                .setAlign(Blockly.ALIGN_CENTRE);
            this.setPreviousStatement(true);
            this.setNextStatement(true);
            this.setColour("#5FA8F5"); // Motion Color
        }
    };
    javascriptGenerator.forBlock['go_to_location'] = (block) => {
        // Use stored positions or default
        const x = block.posX || 10;
        const y = block.posY || 8;
        return `goToLocation(${x}, ${y});\n${wait()}`;
    };

    Blockly.Blocks["move_relative"] = {
        init: function () {
            this.appendDummyInput()
                .appendField(new Blockly.FieldImage("/icons/compass.svg", 40, 40, "*"))
                .setAlign(Blockly.ALIGN_CENTRE);
            this.appendDummyInput()
                .appendField("Move relative")
                .setAlign(Blockly.ALIGN_CENTRE);

            this.setPreviousStatement(true);
            this.setNextStatement(true);
            this.setColour("#5FA8F5");

            // store direction
            this.direction = "CENTER"; // UP | DOWN | LEFT | RIGHT | CENTER
        },
    };

    javascriptGenerator.forBlock["move_relative"] = function (block) {
        return `moveRelative("${block.direction}");\n${wait()}`;
    };



    // --- LOOKS (Purple 260) ---
    const EMOJI_OPTIONS = [["🙂", "🙂"], ["👋", "👋"], ["❤️", "❤️"], ["🎉", "🎉"], ["⭐", "⭐"], ["🍎", "🍎"], ["🐶", "🐶"]];

    Blockly.Blocks['looks_say'] = {
        init: function () {
            this.appendDummyInput()
                .appendField(new Blockly.FieldImage("/icons/say.svg", 20, 20, "*"))
                .appendField("Say")
                .appendField(new Blockly.FieldDropdown(EMOJI_OPTIONS), "MSG");
            this.setPreviousStatement(true);
            this.setNextStatement(true);
            this.setColour(260);
        }
    };
    javascriptGenerator.forBlock['looks_say'] = (block) => `say(${getTarget()}, "${block.getFieldValue('MSG')}");\n${wait()}`;

    // ... (Show/Hide/Grow/Shrink remain strict stacks)

    Blockly.Blocks['looks_show'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/show.svg", 20, 20, "*")).appendField("Visible"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260); } };
    javascriptGenerator.forBlock['looks_show'] = () => `setVisible(${getTarget()}, true);\n${wait()}`;

    Blockly.Blocks['looks_hide'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/hide.svg", 20, 20, "*")).appendField("Hide"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260); } };
    javascriptGenerator.forBlock['looks_hide'] = () => `setVisible(${getTarget()}, false);\n${wait()}`;

    Blockly.Blocks['looks_grow'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/nav-expand.svg", 20, 20, "*")).appendField("Enlarge"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260); } };
    javascriptGenerator.forBlock['looks_grow'] = () => `changeSize(${getTarget()}, 10);\n${wait()}`;

    Blockly.Blocks['looks_shrink'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/nav-contract.svg", 20, 20, "*")).appendField("Zoomout"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260); } };
    javascriptGenerator.forBlock['looks_shrink'] = () => `changeSize(${getTarget()}, -10);\n${wait()}`;

    Blockly.Blocks['looks_turn_back'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/undo.svg", 20, 20, "*")).appendField("Turn Back"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260); } };
    javascriptGenerator.forBlock['looks_turn_back'] = () => `turnLeft(${getTarget()}); turnLeft(${getTarget()});\n${wait()}`;

    Blockly.Blocks['looks_walk'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/right.svg", 20, 20, "*")).appendField("Walk"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260); } };
    javascriptGenerator.forBlock['looks_walk'] = () => `moveForward(${getTarget()});\n${wait()}`;

    Blockly.Blocks['looks_call'] = {
        init: function () {
            this.appendDummyInput()
                .appendField(new Blockly.FieldImage("/icons/megaphone.svg", 20, 20, "*"))
                .appendField("Call")
                .appendField(new Blockly.FieldDropdown([["Bear", "Teddy"], ["Dog", "Dog"], ["Cat", "Cat"]]), "NAME");
            this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260);
        }
    };
    javascriptGenerator.forBlock['looks_call'] = (block) => `say(${getTarget()}, "Hello ${block.getFieldValue('NAME')}!");\n${wait()}`;

    Blockly.Blocks['looks_symmetry'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/compass.svg", 20, 20, "*")).appendField("Symmetry"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260); } };
    javascriptGenerator.forBlock['looks_symmetry'] = () => `symmetry(${getTarget()});\n${wait()}`;


    // --- CONTROL (Orange 30) ---
    Blockly.Blocks['control_forever'] = {
        init: function () {
            this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/forever.svg", 20, 20, "*")).appendField("Forever");
            this.appendStatementInput("DO").setCheck(null);
            this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(30);
        }
    };
    // REAL INFINITE LOOP - Checks window.isActive() to allow Stop Button to break it
    javascriptGenerator.forBlock['control_forever'] = (b) => {
        const branch = javascriptGenerator.statementToCode(b, 'DO');
        return `while(window.isActive()) {\n${branch}\n${yieldLoop()}}\n`;
    };

    Blockly.Blocks['control_repeat'] = {
        init: function () {
            this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/repeat.svg", 20, 20, "*")).appendField("Repeat 4");
            this.appendStatementInput("DO").setCheck(null);
            this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(30);
        }
    };
    // Safe Repeat - Also checks isActive so it stops immediately
    javascriptGenerator.forBlock['control_repeat'] = (b) => {
        const branch = javascriptGenerator.statementToCode(b, 'DO');
        return `for(let i=0; i<4 && window.isActive(); i++){\n${branch}\n}\n`;
    };

    Blockly.Blocks['control_turn'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/turn-right.svg", 20, 20, "*")).appendField("Turn"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(30); } };
    javascriptGenerator.forBlock['control_turn'] = () => `turnRight(${getTarget()});\n${wait()}`;

    Blockly.Blocks['control_reverse'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/turn-left.svg", 20, 20, "*")).appendField("Reverse"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(30); } };
    javascriptGenerator.forBlock['control_reverse'] = () => `turnLeft(${getTarget()});\n${wait()}`;

    Blockly.Blocks['control_stop'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/hand-click.svg", 20, 20, "*")).appendField("Stop"); this.setPreviousStatement(true); this.setColour(30); } };
    javascriptGenerator.forBlock['control_stop'] = () => 'stopAll();\n';

    Blockly.Blocks['control_scene'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/flag.svg", 20, 20, "*")).appendField("Change Scene"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(30); } };
    javascriptGenerator.forBlock['control_scene'] = () => `changeScene();\n${wait()}`;


    // --- EVENTS (Yellow 60) ---
    Blockly.Blocks['event_flag'] = {
        init: function () {
            this.appendDummyInput()
                .appendField(new Blockly.FieldImage("/icons/flag.svg", 40, 40, "*"))
                .appendField("Start"); // Optional: Keep short label "Start" or remove entirely if icon is enough.
            this.setNextStatement(true);
            this.setColour(60);
            this.setDeletable(false);
        }
    };
    javascriptGenerator.forBlock['event_flag'] = () => '// On Flag\n';

    Blockly.Blocks['event_up'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/up.svg", 20, 20, "*")).appendField("Event Up"); this.setNextStatement(true); this.setColour(60); } };
    javascriptGenerator.forBlock['event_up'] = () => '// On Up\n';

    Blockly.Blocks['event_down'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/down.svg", 20, 20, "*")).appendField("Event Down"); this.setNextStatement(true); this.setColour(60); } };
    javascriptGenerator.forBlock['event_down'] = () => '// On Down\n';

    Blockly.Blocks['event_mail_give'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/mail.svg", 20, 20, "*")).appendField("Mail Give"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(60); } };
    javascriptGenerator.forBlock['event_mail_give'] = () => `showFeedback("Mail Sent!");\n${wait()}`;

    Blockly.Blocks['event_mail_get'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/mail.svg", 20, 20, "*")).appendField("Mail Get"); this.setNextStatement(true); this.setColour(60); } };
    javascriptGenerator.forBlock['event_mail_get'] = () => '// On Mail\n';

    Blockly.Blocks['event_press'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/hand-click.svg", 20, 20, "*")).appendField("Press"); this.setNextStatement(true); this.setColour(60); } };
    javascriptGenerator.forBlock['event_press'] = () => '// On Press\n';


    // --- PEN (Green 120) ---
    Blockly.Blocks['pen_down'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/pen-down.svg", 20, 20, "*")).appendField("Writing Down"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); } };
    javascriptGenerator.forBlock['pen_down'] = () => `penDown();\n${wait()}`;

    Blockly.Blocks['pen_up'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/pen-up.svg", 20, 20, "*")).appendField("Writing Up"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); } };
    javascriptGenerator.forBlock['pen_up'] = () => `penUp();\n${wait()}`;

    Blockly.Blocks['pen_brush'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/pen-down.svg", 20, 20, "*")).appendField("Brush"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); } };
    javascriptGenerator.forBlock['pen_brush'] = () => `showFeedback("Brush Mode");\n${wait()}`;

    Blockly.Blocks['pen_eraser'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/erase.svg", 20, 20, "*")).appendField("Eraser"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); } };
    javascriptGenerator.forBlock['pen_eraser'] = () => `if(window.clearPen) window.clearPen();\n${wait()}`;

    Blockly.Blocks['pen_graph'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/compass.svg", 20, 20, "*")).appendField("Graph Draw"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); } };
    javascriptGenerator.forBlock['pen_graph'] = () => `showFeedback("Graph Mode");\n${wait()}`;

    Blockly.Blocks['pen_adjust'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/pen-down.svg", 20, 20, "*")).appendField("Adjust Pen"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); } };
    javascriptGenerator.forBlock['pen_adjust'] = () => `showFeedback("Pen Adjusted");\n${wait()}`;


    // --- SOUND (Pink 330) ---
    Blockly.Blocks['sound_record'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/megaphone.svg", 20, 20, "*")).appendField("Voice Record"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(330); } };
    javascriptGenerator.forBlock['sound_record'] = () => `showFeedback("Recording...");\n${wait()}`;

    Blockly.Blocks['sound_vol'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/sound.svg", 20, 20, "*")).appendField("Volume Adjust"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(330); } };
    javascriptGenerator.forBlock['sound_vol'] = () => `showFeedback("Volume Changed");\n${wait()}`;

    Blockly.Blocks['sound_animal'] = {
        init: function () {
            this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/sound.svg", 20, 20, "*")).appendField("Sound of").appendField(new Blockly.FieldDropdown([["Bear", "grunt"], ["Dog", "bark"], ["Cat", "meow"]]), "VAL");
            this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(330);
        }
    };
    javascriptGenerator.forBlock['sound_animal'] = (b) => `playSound("${b.getFieldValue('VAL')}");\n${wait()}`;

    Blockly.Blocks['sound_music'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/sound.svg", 20, 20, "*")).appendField("Play Note"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(330); } };
    javascriptGenerator.forBlock['sound_music'] = () => `playNote();\n${wait()}`;

    Blockly.Blocks['sound_mute'] = { init: function () { this.appendDummyInput().appendField(new Blockly.FieldImage("/icons/sound.svg", 20, 20, "*")).appendField("Mute"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(330); } };
    javascriptGenerator.forBlock['sound_mute'] = () => `showFeedback("Muted");\n${wait()}`;
}
