import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Persona, 
  Memory, 
  TimelineEvent, 
  Story, 
  Conversation, 
  ChatMessage, 
  FamilyMember, 
  UserSettings, 
  ToastNotification 
} from '../types';
import { 
  INITIAL_PERSONAS, 
  INITIAL_MEMORIES, 
  INITIAL_TIMELINE_EVENTS, 
  INITIAL_STORIES, 
  INITIAL_CONVERSATIONS, 
  INITIAL_FAMILY_MEMBERS, 
  INITIAL_SETTINGS 
} from '../data/mockData';

interface AppContextType {
  personas: Persona[];
  memories: Memory[];
  timelineEvents: TimelineEvent[];
  stories: Story[];
  conversations: Conversation[];
  familyMembers: FamilyMember[];
  settings: UserSettings;
  toasts: ToastNotification[];
  
  // Active selection / modals
  selectedMemory: Memory | null;
  setSelectedMemory: (mem: Memory | null) => void;
  selectedStory: Story | null;
  setSelectedStory: (story: Story | null) => void;
  selectedTimelineEvent: TimelineEvent | null;
  setSelectedTimelineEvent: (event: TimelineEvent | null) => void;
  isUploadModalOpen: boolean;
  setIsUploadModalOpen: (open: boolean) => void;

  // Actions
  addToast: (title: string, description?: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  
  addPersona: (persona: Omit<Persona, 'id' | 'memoryCount' | 'conversationCount' | 'isAiSimulated'>) => Persona;
  updatePersona: (id: string, updates: Partial<Persona>) => void;
  deletePersona: (id: string) => void;
  getPersonaById: (id: string) => Persona | undefined;

  addMemory: (memory: Omit<Memory, 'id'>) => Memory;
  updateMemory: (id: string, updates: Partial<Memory>) => void;
  deleteMemory: (id: string) => void;
  getMemoriesByPersona: (personaId: string) => Memory[];

  addTimelineEvent: (event: Omit<TimelineEvent, 'id'>) => TimelineEvent;
  getTimelineByPersona: (personaId: string) => TimelineEvent[];

  generateStoryFromMemory: (memoryId: string, title?: string) => Promise<Story>;

  sendMessage: (personaId: string, text: string) => Promise<ChatMessage>;
  getConversationByPersona: (personaId: string) => Conversation | undefined;

  inviteFamilyMember: (data: { name: string; email: string; relationship: string; role: 'Owner' | 'Editor' | 'Viewer' }) => void;
  updateFamilyMemberRole: (id: string, role: 'Owner' | 'Editor' | 'Viewer') => void;
  removeFamilyMember: (id: string) => void;

  updateSettings: (updates: Partial<UserSettings>) => void;
  exportAllData: () => void;
  resetToDefaultData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [personas, setPersonas] = useState<Persona[]>(() => {
    const saved = localStorage.getItem('echoes_personas');
    return saved ? JSON.parse(saved) : INITIAL_PERSONAS;
  });

  const [memories, setMemories] = useState<Memory[]>(() => {
    const saved = localStorage.getItem('echoes_memories');
    return saved ? JSON.parse(saved) : INITIAL_MEMORIES;
  });

  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(() => {
    const saved = localStorage.getItem('echoes_timeline');
    return saved ? JSON.parse(saved) : INITIAL_TIMELINE_EVENTS;
  });

  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('echoes_stories');
    return saved ? JSON.parse(saved) : INITIAL_STORIES;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('echoes_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(() => {
    const saved = localStorage.getItem('echoes_family');
    return saved ? JSON.parse(saved) : INITIAL_FAMILY_MEMBERS;
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('echoes_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [selectedTimelineEvent, setSelectedTimelineEvent] = useState<TimelineEvent | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('echoes_personas', JSON.stringify(personas));
  }, [personas]);

  useEffect(() => {
    localStorage.setItem('echoes_memories', JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem('echoes_timeline', JSON.stringify(timelineEvents));
  }, [timelineEvents]);

  useEffect(() => {
    localStorage.setItem('echoes_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('echoes_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('echoes_family', JSON.stringify(familyMembers));
  }, [familyMembers]);

  useEffect(() => {
    localStorage.setItem('echoes_settings', JSON.stringify(settings));
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const addToast = (title: string, description?: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ToastNotification = { id, title, description, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addPersona = (data: Omit<Persona, 'id' | 'memoryCount' | 'conversationCount' | 'isAiSimulated'>) => {
    const id = `persona-${Date.now()}`;
    const newPersona: Persona = {
      ...data,
      id,
      memoryCount: 0,
      conversationCount: 0,
      isAiSimulated: true,
      lastConversationAt: 'Just created',
      voiceStatus: data.voiceSampleUrl ? 'ready' : 'unconfigured',
    };
    setPersonas((prev) => [newPersona, ...prev]);
    
    // Initialize an empty conversation
    const newConv: Conversation = {
      id: `conv-${Date.now()}`,
      personaId: id,
      personaName: newPersona.name,
      personaAvatar: newPersona.avatar,
      lastMessage: `Memory archive initialized for ${newPersona.name}.`,
      updatedAt: 'Just now',
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'ai',
          personaId: id,
          text: `Hello. I am an AI simulation grounded in the memories preserved for ${newPersona.name}. You can ask me about preserved stories, favorite moments, or life events.`,
          timestamp: 'Just now',
        }
      ]
    };
    setConversations((prev) => [newConv, ...prev]);

    addToast('Digital Person Created', `${newPersona.name}'s memory archive is ready to explore.`, 'success');
    return newPersona;
  };

  const updatePersona = (id: string, updates: Partial<Persona>) => {
    setPersonas((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    addToast('Profile Updated', 'Changes saved successfully.', 'success');
  };

  const deletePersona = (id: string) => {
    setPersonas((prev) => prev.filter((p) => p.id !== id));
    setMemories((prev) => prev.filter((m) => m.personaId !== id));
    setTimelineEvents((prev) => prev.filter((t) => t.personaId !== id));
    setStories((prev) => prev.filter((s) => s.personaId !== id));
    setConversations((prev) => prev.filter((c) => c.personaId !== id));
    addToast('Persona Removed', 'The digital memory persona and associated memories were deleted.', 'info');
  };

  const getPersonaById = (id: string) => personas.find((p) => p.id === id);

  const addMemory = (memoryData: Omit<Memory, 'id'>) => {
    const id = `mem-${Date.now()}`;
    const newMemory: Memory = { ...memoryData, id };
    setMemories((prev) => [newMemory, ...prev]);
    
    // Update persona memory count
    setPersonas((prev) => prev.map((p) => p.id === memoryData.personaId ? { ...p, memoryCount: p.memoryCount + 1 } : p));
    
    addToast('Memory Preserved', `"${newMemory.title}" added to the memory vault.`, 'success');
    return newMemory;
  };

  const updateMemory = (id: string, updates: Partial<Memory>) => {
    setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
    addToast('Memory Updated', 'Memory details refreshed.', 'success');
  };

  const deleteMemory = (id: string) => {
    const mem = memories.find((m) => m.id === id);
    setMemories((prev) => prev.filter((m) => m.id !== id));
    if (mem) {
      setPersonas((prev) => prev.map((p) => p.id === mem.personaId ? { ...p, memoryCount: Math.max(0, p.memoryCount - 1) } : p));
    }
    addToast('Memory Deleted', 'The memory was removed from the vault.', 'info');
  };

  const getMemoriesByPersona = (personaId: string) => memories.filter((m) => m.personaId === personaId);

  const addTimelineEvent = (eventData: Omit<TimelineEvent, 'id'>) => {
    const id = `time-${Date.now()}`;
    const newEvent: TimelineEvent = { ...eventData, id };
    setTimelineEvents((prev) => [...prev, newEvent].sort((a, b) => a.year - b.year));
    addToast('Timeline Updated', `Added "${newEvent.title}" (${newEvent.year}) to timeline.`, 'success');
    return newEvent;
  };

  const getTimelineByPersona = (personaId: string) => {
    return timelineEvents
      .filter((t) => t.personaId === personaId)
      .sort((a, b) => a.year - b.year);
  };

  const generateStoryFromMemory = async (memoryId: string, customTitle?: string): Promise<Story> => {
    const mem = memories.find((m) => m.id === memoryId);
    const persona = mem ? getPersonaById(mem.personaId) : personas[0];
    
    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 1600));

    const newStory: Story = {
      id: `story-${Date.now()}`,
      personaId: persona ? persona.id : 'persona-1',
      personaName: persona ? persona.name : 'Preserved Memory',
      title: customTitle || `Reflections on ${mem ? mem.title : 'Cherished Moments'}`,
      subtitle: `An AI-curated narrative synthesized from preserved recordings and photographs.`,
      category: mem ? mem.category : 'Life Journey',
      coverImage: mem ? mem.mediaUrl : 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
      date: `Generated ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
      readTime: '3 min read',
      content: [
        `Looking back across the years, moments like ${mem ? mem.title : 'this'} remain etched into our family’s shared heritage. As ${persona ? persona.name : 'they'} often reminded us: true legacy is found not in grandiose monuments, but in the quiet, compassionate acts that touched ordinary days.`,
        mem ? mem.fullStory || mem.description : 'The memories we hold dear bridge the past with today, giving voice to wisdom that endures across generations.',
        `Through every season, these preserved recollections illuminate our path forward, serving as a beacon of warmth and unconditional love.`
      ],
      memoryReferences: mem ? [mem.title] : ['Preserved Vault Archive'],
    };

    setStories((prev) => [newStory, ...prev]);
    addToast('Story Generated', `Created editorial story for "${newStory.title}"`, 'success');
    return newStory;
  };

  const sendMessage = async (personaId: string, text: string): Promise<ChatMessage> => {
    const persona = getPersonaById(personaId) || personas[0];
    const relatedMemories = getMemoriesByPersona(personaId);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      personaId,
      text,
      timestamp: 'Just now',
    };

    // Update conversation with user message
    setConversations((prev) => {
      const existing = prev.find((c) => c.personaId === personaId);
      if (existing) {
        return prev.map((c) =>
          c.personaId === personaId
            ? {
                ...c,
                lastMessage: text,
                updatedAt: 'Just now',
                messages: [...c.messages, userMsg],
              }
            : c
        );
      } else {
        return [
          {
            id: `conv-${Date.now()}`,
            personaId,
            personaName: persona.name,
            personaAvatar: persona.avatar,
            lastMessage: text,
            updatedAt: 'Just now',
            messages: [userMsg],
          },
          ...prev,
        ];
      }
    });

    // Simulate AI thinking and generative grounded response
    await new Promise((resolve) => setTimeout(resolve, 1400));

    // Choose relevant memory citations
    const sampleCitations = relatedMemories.slice(0, 2).map((m) => ({
      memoryId: m.id,
      title: m.title,
      year: m.year,
    }));

    // Craft contextual grounded AI response
    let responseText = '';
    const lower = text.toLowerCase();
    if (lower.includes('childhood') || lower.includes('born') || lower.includes('young')) {
      responseText = `Reflecting on those early years, simplicity was our greatest luxury. We would run along the hill paths until twilight fell, listening for dinner calls carrying across the terrace gardens. That sense of wonder never truly left me.`;
    } else if (lower.includes('job') || lower.includes('career') || lower.includes('work') || lower.includes('bridge')) {
      responseText = `In all my years of work, the most vital lesson was patience. When the floods tested our timber foundations, we learned that giving way to the current with flexibility is far stronger than stubborn rigidity.`;
    } else if (lower.includes('family') || lower.includes('love') || lower.includes('advice') || lower.includes('cherish')) {
      responseText = `The moments I cherish most were never the awards or milestones, but the quiet conversations over morning tea when the whole household was peaceful. Make sure you take time today to tell the people beside you how much they mean to you.`;
    } else {
      responseText = `That brings back such vivid warmth. Whenever I reflect on our journey, it is the shared laughter and quiet resilience during uncertain times that stands out most. What else would you like to explore together?`;
    }

    const aiMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'ai',
      personaId,
      text: responseText,
      timestamp: 'Just now',
      memoryCitations: sampleCitations.length > 0 ? sampleCitations : undefined,
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.personaId === personaId
          ? {
              ...c,
              lastMessage: responseText,
              updatedAt: 'Just now',
              messages: [...c.messages, aiMsg],
            }
          : c
      )
    );

    setPersonas((prev) =>
      prev.map((p) =>
        p.id === personaId
          ? {
              ...p,
              conversationCount: p.conversationCount + 1,
              lastConversationAt: 'Just now',
            }
          : p
      )
    );

    return aiMsg;
  };

  const getConversationByPersona = (personaId: string) => {
    return conversations.find((c) => c.personaId === personaId);
  };

  const inviteFamilyMember = (data: { name: string; email: string; relationship: string; role: 'Owner' | 'Editor' | 'Viewer' }) => {
    const newMember: FamilyMember = {
      id: `fam-${Date.now()}`,
      name: data.name,
      email: data.email,
      relationship: data.relationship,
      role: data.role,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=300&q=80`,
      status: 'invited',
      joinedDate: 'Invited just now',
      accessiblePersonas: ['all'],
    };
    setFamilyMembers((prev) => [...prev, newMember]);
    addToast('Invitation Sent', `Sent family invitation to ${data.email}`, 'success');
  };

  const updateFamilyMemberRole = (id: string, role: 'Owner' | 'Editor' | 'Viewer') => {
    setFamilyMembers((prev) => prev.map((f) => (f.id === id ? { ...f, role } : f)));
    addToast('Permissions Updated', 'Member access level was modified.', 'info');
  };

  const removeFamilyMember = (id: string) => {
    setFamilyMembers((prev) => prev.filter((f) => f.id !== id));
    addToast('Member Removed', 'Family member access was revoked.', 'info');
  };

  const updateSettings = (updates: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
    addToast('Settings Saved', 'Your privacy and account preferences were updated.', 'success');
  };

  const exportAllData = () => {
    const fullArchive = {
      exportDate: new Date().toISOString(),
      platform: 'ECHOES Digital Legacy Archive',
      personas,
      memories,
      timelineEvents,
      stories,
      familyMembers,
      settings,
    };
    const blob = new Blob([JSON.stringify(fullArchive, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `echoes-memory-vault-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Archive Exported', 'Full memory vault data downloaded as JSON.', 'success');
  };

  const resetToDefaultData = () => {
    setPersonas(INITIAL_PERSONAS);
    setMemories(INITIAL_MEMORIES);
    setTimelineEvents(INITIAL_TIMELINE_EVENTS);
    setStories(INITIAL_STORIES);
    setConversations(INITIAL_CONVERSATIONS);
    setFamilyMembers(INITIAL_FAMILY_MEMBERS);
    setSettings(INITIAL_SETTINGS);
    localStorage.clear();
    addToast('Archive Reset', 'Reset data back to original demonstration set.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        personas,
        memories,
        timelineEvents,
        stories,
        conversations,
        familyMembers,
        settings,
        toasts,
        selectedMemory,
        setSelectedMemory,
        selectedStory,
        setSelectedStory,
        selectedTimelineEvent,
        setSelectedTimelineEvent,
        isUploadModalOpen,
        setIsUploadModalOpen,
        addToast,
        removeToast,
        addPersona,
        updatePersona,
        deletePersona,
        getPersonaById,
        addMemory,
        updateMemory,
        deleteMemory,
        getMemoriesByPersona,
        addTimelineEvent,
        getTimelineByPersona,
        generateStoryFromMemory,
        sendMessage,
        getConversationByPersona,
        inviteFamilyMember,
        updateFamilyMemberRole,
        removeFamilyMember,
        updateSettings,
        exportAllData,
        resetToDefaultData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
