
export enum AppStep {
  INTRO = 'INTRO',
  RITUAL = 'RITUAL',
  INTENT = 'INTENT',
  SHAKING = 'SHAKING',
  ZHIJIAO = 'ZHIJIAO',
  RESULT = 'RESULT',
  TALISMAN = 'TALISMAN'
}

export interface DivinationStick {
  id: number;
  grade: '大吉' | '上吉' | '中吉' | '中平' | '下下';
  poem: string;
  originalText: string;
  wealthMeaning: string;
}

export interface UserInput {
  name: string;
  concern: string;
}

export interface InterpretationResult {
  stick: DivinationStick;
  aiResponse: string;
}
