/**
 * InputManager — Handles keyboard, mouse, and gamepad input with action mapping.
 * 
 * Supports rebindable keys and abstracts raw input into game actions.
 */

export interface MouseDelta {
  x: number;
  y: number;
}

type ActionName = string;

const DEFAULT_KEY_BINDINGS: Record<ActionName, string[]> = {
  moveForward: ['KeyW', 'ArrowUp'],
  moveBackward: ['KeyS', 'ArrowDown'],
  strafeLeft: ['KeyA', 'ArrowLeft'],
  strafeRight: ['KeyD', 'ArrowRight'],
  fire: ['Mouse0'],
  altFire: ['Mouse2'],
  use: ['KeyE', 'Space'],
  jump: ['Space'],
  crouch: ['KeyC', 'ControlLeft'],
  menu: ['Escape'],
  confirm: ['Enter'],
  quickSave: ['F6'],
  quickLoad: ['F9'],
  automap: ['Tab'],
  weapon0: ['Digit0'],
  weapon1: ['Digit1'],
  weapon2: ['Digit2'],
  weapon3: ['Digit3'],
  weapon4: ['Digit4'],
  weapon5: ['Digit5'],
  weapon6: ['Digit6'],
  weapon7: ['Digit7'],
  weapon8: ['Digit8'],
  weapon9: ['Digit9'],
  prevWeapon: ['WheelDown'],
  nextWeapon: ['WheelUp'],
  inventory: ['KeyI'],
  useItem: ['KeyQ'],
};

export class InputManager {
  private keysDown: Set<string> = new Set();
  private keysPressed: Set<string> = new Set();
  private mouseDown: Set<number> = new Set();
  private mousePressed: Set<number> = new Set();
  private mouseDeltaX = 0;
  private mouseDeltaY = 0;
  private wheelDelta = 0;
  private bindings: Record<ActionName, string[]>;
  private mouseSensitivity = 1.0;
  private invertY = false;

  constructor(canvas: HTMLCanvasElement) {
    this.bindings = { ...DEFAULT_KEY_BINDINGS };
    
    // Keyboard events
    window.addEventListener('keydown', (e) => {
      if (!this.keysDown.has(e.code)) {
        this.keysPressed.add(e.code);
      }
      this.keysDown.add(e.code);
      
      // Prevent default for game keys
      if (e.code !== 'F12' && e.code !== 'F5') {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });

    // Mouse events
    canvas.addEventListener('mousedown', (e) => {
      if (!this.mouseDown.has(e.button)) {
        this.mousePressed.add(e.button);
      }
      this.mouseDown.add(e.button);
    });

    canvas.addEventListener('mouseup', (e) => {
      this.mouseDown.delete(e.button);
    });

    canvas.addEventListener('mousemove', (e) => {
      this.mouseDeltaX += e.movementX;
      this.mouseDeltaY += e.movementY;
    });

    canvas.addEventListener('wheel', (e) => {
      this.wheelDelta += e.deltaY;
      e.preventDefault();
    }, { passive: false });

    // Context menu prevention
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  /**
   * Check if an action was just pressed this frame.
   */
  isActionPressed(action: ActionName): boolean {
    const keys = this.bindings[action];
    if (!keys) return false;
    
    for (const key of keys) {
      if (key.startsWith('Mouse')) {
        const button = parseInt(key.replace('Mouse', ''));
        if (this.mousePressed.has(button)) return true;
      } else if (key === 'WheelUp') {
        if (this.wheelDelta < 0) return true;
      } else if (key === 'WheelDown') {
        if (this.wheelDelta > 0) return true;
      } else {
        if (this.keysPressed.has(key)) return true;
      }
    }
    return false;
  }

  /**
   * Check if an action is being held down.
   */
  isActionHeld(action: ActionName): boolean {
    const keys = this.bindings[action];
    if (!keys) return false;
    
    for (const key of keys) {
      if (key.startsWith('Mouse')) {
        const button = parseInt(key.replace('Mouse', ''));
        if (this.mouseDown.has(button)) return true;
      } else {
        if (this.keysDown.has(key)) return true;
      }
    }
    return false;
  }

  /**
   * Get accumulated mouse movement since last frame.
   */
  getMouseDelta(): MouseDelta {
    return {
      x: this.mouseDeltaX * this.mouseSensitivity,
      y: (this.invertY ? -this.mouseDeltaY : this.mouseDeltaY) * this.mouseSensitivity,
    };
  }

  getWheelDelta(): number {
    return this.wheelDelta;
  }

  setMouseSensitivity(sensitivity: number): void {
    this.mouseSensitivity = sensitivity;
  }

  setInvertY(invert: boolean): void {
    this.invertY = invert;
  }

  rebindAction(action: ActionName, keys: string[]): void {
    this.bindings[action] = keys;
  }

  getBindings(): Record<ActionName, string[]> {
    return { ...this.bindings };
  }

  /**
   * Called at end of each frame to clear per-frame state.
   */
  endFrame(): void {
    this.keysPressed.clear();
    this.mousePressed.clear();
    this.mouseDeltaX = 0;
    this.mouseDeltaY = 0;
    this.wheelDelta = 0;
  }
}
