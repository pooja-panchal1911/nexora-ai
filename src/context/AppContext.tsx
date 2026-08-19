import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ApiKeyItem,
  ChatSession,
  GeneratedImage,
  IntegrationItem,
  NotificationItem,
  Project,
  ScreenId,
  TeamMember,
  ThemeMode,
  ToastMessage,
  UserProfile,
} from '../types';
import {
  INITIAL_API_KEYS,
  INITIAL_CHAT_SESSIONS,
  INITIAL_IMAGES,
  INITIAL_INTEGRATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROJECTS,
  INITIAL_TEAM,
  INITIAL_USER,
} from '../data/mockData';

interface AppContextType {
  // Theme
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  isDarkMode: boolean;

  // Navigation
  currentScreen: ScreenId;
  setCurrentScreen: (screen: ScreenId) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  isMobileNavOpen: boolean;
  setIsMobileNavOpen: (open: boolean) => void;

  // User
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  updateUser: (updates: Partial<UserProfile>) => void;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;

  // Data collections & CRUD
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  addProject: (project: Omit<Project, 'id' | 'tokensUsed' | 'requestsCount' | 'lastUpdated'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  apiKeys: ApiKeyItem[];
  setApiKeys: React.Dispatch<React.SetStateAction<ApiKeyItem[]>>;
  createApiKey: (name: string, environment: 'Production' | 'Staging' | 'Development') => ApiKeyItem;
  addApiKey: (apiKey: Partial<ApiKeyItem>) => void;
  revokeApiKey: (id: string) => void;

  teamMembers: TeamMember[];
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  inviteTeamMember: (name: string, email: string, role: 'Owner' | 'Admin' | 'Editor' | 'Viewer') => void;
  addTeamMember: (member: Partial<TeamMember>) => void;
  updateTeamMemberRole: (id: string, role: TeamMember['role']) => void;
  removeTeamMember: (id: string) => void;

  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearAllNotifications: () => void;
  deleteNotification: (id: string) => void;

  integrations: IntegrationItem[];
  toggleIntegration: (id: string) => void;

  images: GeneratedImage[];
  addImage: (image: Omit<GeneratedImage, 'id' | 'createdAt'>) => void;
  toggleFavoriteImage: (id: string) => void;
  deleteImage: (id: string) => void;

  chatSessions: ChatSession[];
  currentChatId: string;
  setCurrentChatId: (id: string) => void;
  createNewChat: (title?: string) => string;
  deleteChat: (id: string) => void;
  togglePinChat: (id: string) => void;
  renameChat: (id: string, newTitle: string) => void;
  addMessageToChat: (chatId: string, message: { sender: 'user' | 'assistant'; content: string; model?: string; codeBlocks?: { language: string; code: string }[] }) => void;

  // Global Command Palette & Search
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;

  // Toast System
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('nexora_theme') as ThemeMode;
    return saved || 'dark';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  useEffect(() => {
    localStorage.setItem('nexora_theme', theme);
    const root = document.documentElement;

    if (theme === 'dark') {
      root.classList.add('dark');
      setIsDarkMode(true);
    } else if (theme === 'light') {
      root.classList.remove('dark');
      setIsDarkMode(false);
    } else {
      // System
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      if (mediaQuery.matches) {
        root.classList.add('dark');
        setIsDarkMode(true);
      } else {
        root.classList.remove('dark');
        setIsDarkMode(false);
      }
    }
  }, [theme]);

  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>('proj_01');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState<boolean>(false);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);

  // Data Collections State
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('nexora_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>(() => {
    const saved = localStorage.getItem('nexora_api_keys');
    return saved ? JSON.parse(saved) : INITIAL_API_KEYS;
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem('nexora_team');
    return saved ? JSON.parse(saved) : INITIAL_TEAM;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('nexora_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [integrations, setIntegrations] = useState<IntegrationItem[]>(() => {
    const saved = localStorage.getItem('nexora_integrations');
    return saved ? JSON.parse(saved) : INITIAL_INTEGRATIONS;
  });

  const [images, setImages] = useState<GeneratedImage[]>(() => {
    const saved = localStorage.getItem('nexora_images');
    return saved ? JSON.parse(saved) : INITIAL_IMAGES;
  });

  const [chatSessions, setChatSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('nexora_chats');
    return saved ? JSON.parse(saved) : INITIAL_CHAT_SESSIONS;
  });

  const [currentChatId, setCurrentChatId] = useState<string>(
    chatSessions[0]?.id || 'chat_1'
  );

  // Search and Palette
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('nexora_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('nexora_api_keys', JSON.stringify(apiKeys));
  }, [apiKeys]);

  useEffect(() => {
    localStorage.setItem('nexora_team', JSON.stringify(teamMembers));
  }, [teamMembers]);

  useEffect(() => {
    localStorage.setItem('nexora_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('nexora_integrations', JSON.stringify(integrations));
  }, [integrations]);

  useEffect(() => {
    localStorage.setItem('nexora_images', JSON.stringify(images));
  }, [images]);

  useEffect(() => {
    localStorage.setItem('nexora_chats', JSON.stringify(chatSessions));
  }, [chatSessions]);

  // Global Keyboard Shortcuts (Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addToast = (
    title: string,
    description?: string,
    type: 'success' | 'error' | 'info' | 'warning' = 'success'
  ) => {
    const id = 'toast_' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (email: string) => {
    setIsAuthenticated(true);
    setUser((prev) => ({
      ...prev,
      email: email || prev.email,
      name: email ? email.split('@')[0] : prev.name,
    }));
    setCurrentScreen('dashboard');
    addToast('Welcome back', `Signed in as ${email || user.email}`, 'success');
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('login');
    addToast('Signed out', 'You have been safely logged out', 'info');
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser((prev) => ({
      ...prev,
      ...updates,
      tokensUsed: updates.tokensUsed !== undefined ? updates.tokensUsed : prev.tokensUsed || prev.tokensUsedThisMonth,
      tokenLimit: updates.tokenLimit !== undefined ? updates.tokenLimit : prev.tokenLimit || prev.tokenMonthlyQuota,
    }));
  };

  // Projects CRUD
  const addProject = (
    projectData: Omit<Project, 'id' | 'tokensUsed' | 'requestsCount' | 'lastUpdated'>
  ) => {
    const newProject: Project = {
      ...projectData,
      id: 'proj_' + Math.random().toString(36).substring(2, 9),
      tokensUsed: 0,
      requestsCount: 0,
      lastUpdated: 'Just now',
    };
    setProjects((prev) => [newProject, ...prev]);
    addToast('Project Created', `${newProject.name} is ready.`, 'success');
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates, lastUpdated: 'Just now' } : p))
    );
    addToast('Project Updated', 'Changes saved successfully.', 'success');
  };

  const deleteProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    addToast('Project Deleted', `${target?.name || 'Project'} was removed.`, 'info');
  };

  // API Keys CRUD
  const createApiKey = (
    name: string,
    environment: 'Production' | 'Staging' | 'Development'
  ) => {
    const randomHex = Math.random().toString(36).substring(2, 12) + Math.random().toString(36).substring(2, 12);
    const prefix = environment === 'Production' ? 'nx_live_' : environment === 'Staging' ? 'nx_stage_' : 'nx_dev_';
    const newKey: ApiKeyItem = {
      id: 'key_' + Math.random().toString(36).substring(2, 9),
      name: name || 'API Secret Key',
      keyPrefix: `${prefix}${randomHex.substring(0, 10)}…`,
      key: `${prefix}${randomHex}`,
      createdDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      created: 'Just now',
      lastUsed: 'Never',
      status: 'Active',
      environment,
      permissions: 'Full Access',
      totalCalls: 0,
    };
    setApiKeys((prev) => [newKey, ...prev]);
    addToast('API Key Generated', `Created key for ${environment}.`, 'success');
    return newKey;
  };

  const addApiKey = (apiKeyData: Partial<ApiKeyItem>) => {
    const randomHex = Math.random().toString(36).substring(2, 12);
    const newKey: ApiKeyItem = {
      id: 'key_' + Math.random().toString(36).substring(2, 9),
      name: apiKeyData.name || 'API Secret Key',
      keyPrefix: apiKeyData.key ? `${apiKeyData.key.slice(0, 10)}…` : `nx_live_${randomHex.substring(0, 8)}…`,
      key: apiKeyData.key || `nx_live_${randomHex}`,
      createdDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      created: apiKeyData.created || 'Just now',
      lastUsed: apiKeyData.lastUsed || 'Never',
      status: apiKeyData.status || 'Active',
      environment: apiKeyData.environment || 'Production',
      permissions: apiKeyData.permissions || 'Full Access',
      totalCalls: apiKeyData.totalCalls || 0,
    };
    setApiKeys((prev) => [newKey, ...prev]);
  };

  const revokeApiKey = (id: string) => {
    setApiKeys((prev) =>
      prev.map((k) => (k.id === id ? { ...k, status: 'Revoked' } : k))
    );
    addToast('API Key Revoked', 'Key can no longer be used for inference calls.', 'warning');
  };

  // Team CRUD
  const inviteTeamMember = (
    name: string,
    email: string,
    role: 'Owner' | 'Admin' | 'Editor' | 'Viewer'
  ) => {
    const newMember: TeamMember = {
      id: 'tm_' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 50000000)}?w=100&fit=crop&q=80`,
      role,
      status: 'Invited',
      lastActive: 'Invited just now',
      joinedAt: 'Just now',
      tokensUsed: 0,
      projectsCount: 1,
    };
    setTeamMembers((prev) => [...prev, newMember]);
    addToast('Invitation Sent', `Sent workspace invite to ${email}`, 'success');
  };

  const addTeamMember = (memberData: Partial<TeamMember>) => {
    const newMember: TeamMember = {
      id: 'tm_' + Math.random().toString(36).substring(2, 9),
      name: memberData.name || 'New Member',
      email: memberData.email || 'user@company.com',
      avatar: memberData.avatar || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80`,
      role: memberData.role || 'Member',
      status: memberData.status || 'Active',
      lastActive: memberData.lastActive || 'Just now',
      joinedAt: memberData.joinedAt || 'Just now',
      tokensUsed: memberData.tokensUsed || 0,
      projectsCount: memberData.projectsCount || 1,
    };
    setTeamMembers((prev) => [...prev, newMember]);
  };

  const updateTeamMemberRole = (id: string, role: TeamMember['role']) => {
    setTeamMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, role } : m))
    );
    addToast('Role Updated', 'Permissions updated', 'success');
  };

  const removeTeamMember = (id: string) => {
    const member = teamMembers.find((m) => m.id === id);
    setTeamMembers((prev) => prev.filter((m) => m.id !== id));
    addToast('Member Removed', `${member?.name} was removed from workspace.`, 'info');
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast('Notifications Cleared', 'All notifications marked as read.', 'info');
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Integrations
  const toggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextState = !item.connected;
          addToast(
            nextState ? 'Integration Connected' : 'Integration Disconnected',
            `${item.name} has been ${nextState ? 'authorized' : 'unlinked'}.`,
            nextState ? 'success' : 'info'
          );
          return {
            ...item,
            connected: nextState,
            lastSync: nextState ? 'Just now' : undefined,
          };
        }
        return item;
      })
    );
  };

  // Images
  const addImage = (imageData: Omit<GeneratedImage, 'id' | 'createdAt'>) => {
    const newImage: GeneratedImage = {
      ...imageData,
      id: 'img_' + Math.random().toString(36).substring(2, 9),
      createdAt: 'Just now',
    };
    setImages((prev) => [newImage, ...prev]);
    addToast('Image Generated', 'Your new asset has been rendered.', 'success');
  };

  const toggleFavoriteImage = (id: string) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, isFavorite: !img.isFavorite } : img))
    );
  };

  const deleteImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    addToast('Image Deleted', 'Asset removed from library.', 'info');
  };

  // Chat Sessions
  const createNewChat = (title?: string) => {
    const id = 'chat_' + Math.random().toString(36).substring(2, 9);
    const newChat: ChatSession = {
      id,
      title: title || 'New Conversation',
      model: 'nexora-pro',
      pinned: false,
      createdAt: 'Today',
      updatedAt: 'Just now',
      messagesCount: 0,
      messages: [],
    };
    setChatSessions((prev) => [newChat, ...prev]);
    setCurrentChatId(id);
    return id;
  };

  const deleteChat = (id: string) => {
    setChatSessions((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (currentChatId === id && remaining.length > 0) {
        setCurrentChatId(remaining[0].id);
      }
      return remaining;
    });
    addToast('Conversation Deleted', 'Chat history was removed.', 'info');
  };

  const togglePinChat = (id: string) => {
    setChatSessions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c))
    );
  };

  const renameChat = (id: string, newTitle: string) => {
    setChatSessions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle } : c))
    );
    addToast('Renamed', 'Conversation title updated.', 'success');
  };

  const addMessageToChat = (
    chatId: string,
    message: { sender: 'user' | 'assistant'; content: string; model?: string; codeBlocks?: { language: string; code: string }[] }
  ) => {
    const msgId = 'msg_' + Math.random().toString(36).substring(2, 9);
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setChatSessions((prev) =>
      prev.map((chat) => {
        if (chat.id === chatId) {
          const updatedMessages = [
            ...chat.messages,
            {
              id: msgId,
              sender: message.sender,
              content: message.content,
              timestamp: time,
              model: message.model,
              codeBlocks: message.codeBlocks,
            },
          ];

          let updatedTitle = chat.title;
          if (chat.messages.length === 0 && message.sender === 'user') {
            updatedTitle = message.content.slice(0, 32) + (message.content.length > 32 ? '...' : '');
          }

          return {
            ...chat,
            title: updatedTitle,
            updatedAt: 'Just now',
            messagesCount: updatedMessages.length,
            messages: updatedMessages,
          };
        }
        return chat;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        isDarkMode,
        currentScreen,
        setCurrentScreen,
        selectedProjectId,
        setSelectedProjectId,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        isMobileNavOpen,
        setIsMobileNavOpen,
        user,
        setUser,
        updateUser,
        isAuthenticated,
        login,
        logout,
        projects,
        setProjects,
        addProject,
        updateProject,
        deleteProject,
        apiKeys,
        setApiKeys,
        createApiKey,
        addApiKey,
        revokeApiKey,
        teamMembers,
        setTeamMembers,
        inviteTeamMember,
        addTeamMember,
        updateTeamMemberRole,
        removeTeamMember,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearAllNotifications,
        deleteNotification,
        integrations,
        toggleIntegration,
        images,
        addImage,
        toggleFavoriteImage,
        deleteImage,
        chatSessions,
        currentChatId,
        setCurrentChatId,
        createNewChat,
        deleteChat,
        togglePinChat,
        renameChat,
        addMessageToChat,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        globalSearchQuery,
        setGlobalSearchQuery,
        toasts,
        addToast,
        removeToast,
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
