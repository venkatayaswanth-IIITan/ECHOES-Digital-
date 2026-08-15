export type MemoryType = 'photo' | 'video' | 'audio' | 'story' | 'document';

export type MemoryCategory = 'Childhood' | 'Family' | 'Life Journey' | 'Career' | 'Letters' | 'Milestone' | 'Everyday Joy';

export interface Memory {
  id: string;
  personaId: string;
  personaName: string;
  title: string;
  date: string;
  year: number;
  type: MemoryType;
  category: MemoryCategory;
  description: string;
  fullStory?: string;
  mediaUrl: string;
  audioDuration?: string;
  tags: string[];
  location?: string;
  recordedBy?: string;
  importance: 'high' | 'medium' | 'normal';
}

export interface Persona {
  id: string;
  name: string;
  relationship: string;
  birthYear: number;
  passingYear?: number;
  avatar: string;
  coverImage?: string;
  tagline: string;
  biography: string;
  personalityTraits: string[];
  favoriteThings: {
    phrase?: string;
    book?: string;
    music?: string;
    place?: string;
    hobby?: string;
  };
  speakingStyle: string;
  voiceSampleUrl?: string;
  voiceStatus: 'ready' | 'processing' | 'unconfigured';
  memoryCount: number;
  conversationCount: number;
  lastConversationAt?: string;
  isAiSimulated: true;
}

export interface TimelineEvent {
  id: string;
  personaId: string;
  personaName: string;
  year: number;
  date: string;
  title: string;
  description: string;
  image?: string;
  category: string;
  memoryIds: string[];
}

export interface Story {
  id: string;
  personaId: string;
  personaName: string;
  title: string;
  subtitle: string;
  category: MemoryCategory;
  coverImage: string;
  date: string;
  readTime: string;
  content: string[];
  memoryReferences: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  personaId: string;
  text: string;
  timestamp: string;
  memoryCitations?: {
    memoryId: string;
    title: string;
    year?: number;
  }[];
  audioDuration?: string;
  isAudioPlaying?: boolean;
}

export interface Conversation {
  id: string;
  personaId: string;
  personaName: string;
  personaAvatar: string;
  lastMessage: string;
  updatedAt: string;
  unreadCount?: number;
  messages: ChatMessage[];
}

export interface FamilyMember {
  id: string;
  name: string;
  email: string;
  relationship: string;
  role: 'Owner' | 'Editor' | 'Viewer';
  avatar: string;
  status: 'active' | 'invited';
  joinedDate: string;
  accessiblePersonas: string[]; // 'all' or specific persona IDs
}

export interface UserSettings {
  name: string;
  email: string;
  avatar: string;
  theme: 'light' | 'dark' | 'system';
  aiDisclosureEnabled: boolean;
  strictSimulationDisclaimer: boolean;
  voiceSynthesisAllowed: boolean;
  memoryVisibility: 'family_only' | 'private' | 'link_shared';
  autoGenerateStories: boolean;
  emailNotifications: boolean;
  twoFactorEnabled: boolean;
}

export interface ToastNotification {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
