export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  message: string;
  imageUrl: string;
}

export type BuiltinTrackId =
  | 'track-3phai6dung'
  | 'track-anhvanoday'
  | 'track-thegioicuaanh';

export type MusicSource =
  | BuiltinTrackId
  | 'custom'
  | 'sunset-box'
  | 'starlight-chime';

export interface MusicConfig {
  source: MusicSource;
  customTrackName: string | null;
  customTrackSize: number | null;
  volume: number; // 0 to 1
  loop: boolean;
  heartChimeEnabled: boolean;
}

export interface LoveShowcaseData {
  partnerA: string;
  partnerB: string;
  headline: string;
  startDate: string; // ISO YYYY-MM-DD
  letterHeader?: string;
  letterTitle: string;
  letterBody: string;
  letterSignature: string;
  letterHeaderFontSize?: number;
  letterMetaFontSize?: number;
  letterTitleFontSize?: number;
  letterFontSize?: number;
  memories: MemoryItem[];
  realmMemories?: Record<ShowcaseRealm, MemoryItem[]>;
  music: MusicConfig;
}

export type ShowcaseRealm = 'heart' | 'sky' | 'underwater' | 'cat-island';

export type ActivePanel = 'none' | 'letter' | 'editor';

export interface TwilightStageHandle {
  triggerHeartbeat: () => void;
  focusMemory: (memoryId: string | null) => void;
  setRealm: (realm: ShowcaseRealm) => void;
  preloadRealm: (realm: ShowcaseRealm) => void;
}
