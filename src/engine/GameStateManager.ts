/**
 * GameStateManager — Manages game state transitions.
 */

export enum GameState {
  LOADING = 'loading',
  MAIN_MENU = 'main_menu',
  EPISODE_SELECT = 'episode_select',
  DIFFICULTY_SELECT = 'difficulty_select',
  PLAYING = 'playing',
  PAUSED = 'paused',
  LEVEL_END = 'level_end',
  GAME_OVER = 'game_over',
  OPTIONS = 'options',
  SAVE_MENU = 'save_menu',
  LOAD_MENU = 'load_menu',
}

export enum Difficulty {
  STILL_KICKING = 0,    // Easy
  PINK_ON_THE_INSIDE = 1, // Normal
  LIGHTLY_BROILED = 2,  // Hard
  WELL_DONE = 3,        // Very Hard
  EXTRA_CRISPY = 4,     // Nightmare
}

export const DIFFICULTY_NAMES: Record<Difficulty, string> = {
  [Difficulty.STILL_KICKING]: 'Still Kicking',
  [Difficulty.PINK_ON_THE_INSIDE]: 'Pink on the Inside',
  [Difficulty.LIGHTLY_BROILED]: 'Lightly Broiled',
  [Difficulty.WELL_DONE]: 'Well Done',
  [Difficulty.EXTRA_CRISPY]: 'Extra Crispy',
};

export interface GameSession {
  episode: number;
  level: number;
  difficulty: Difficulty;
  kills: number;
  totalKills: number;
  secrets: number;
  totalSecrets: number;
  time: number;
}

export class GameStateManager {
  private _currentState: GameState = GameState.LOADING;
  private _previousState: GameState = GameState.LOADING;
  private _session: GameSession | null = null;
  private _difficulty: Difficulty = Difficulty.PINK_ON_THE_INSIDE;
  private listeners: Map<string, Array<(from: GameState, to: GameState) => void>> = new Map();

  get currentState(): GameState {
    return this._currentState;
  }

  get previousState(): GameState {
    return this._previousState;
  }

  get session(): GameSession | null {
    return this._session;
  }

  get difficulty(): Difficulty {
    return this._difficulty;
  }

  setState(newState: GameState): void {
    if (newState === this._currentState) return;
    
    const oldState = this._currentState;
    this._previousState = oldState;
    this._currentState = newState;
    
    // Notify listeners
    const key = `${oldState}->${newState}`;
    const handlers = this.listeners.get(key) || [];
    handlers.forEach(h => h(oldState, newState));
    
    // Global listeners
    const globalHandlers = this.listeners.get('*->*') || [];
    globalHandlers.forEach(h => h(oldState, newState));
    
    console.log(`[State] ${oldState} → ${newState}`);
  }

  setDifficulty(difficulty: Difficulty): void {
    this._difficulty = difficulty;
  }

  startNewGame(episode: number, difficulty: Difficulty): void {
    this._difficulty = difficulty;
    this._session = {
      episode,
      level: 1,
      difficulty,
      kills: 0,
      totalKills: 0,
      secrets: 0,
      totalSecrets: 0,
      time: 0,
    };
    this.setState(GameState.PLAYING);
  }

  onTransition(from: GameState | '*', to: GameState | '*', handler: (from: GameState, to: GameState) => void): void {
    const key = `${from}->${to}`;
    if (!this.listeners.has(key)) {
      this.listeners.set(key, []);
    }
    this.listeners.get(key)!.push(handler);
  }
}
