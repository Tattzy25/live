import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';

interface CompanyInfo {
  name: string;
  industry: string;
  website: string;
  description: string;
}

interface AIConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
}

interface APIKeys {
  openai: string;
  anthropic: string;
  google: string;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  dataEncryption: boolean;
  gdprCompliance: boolean;
  dataRetention: string;
  loginNotifications: boolean;
  sessionTimeout: string;
}

interface NotificationSettings {
  emailNewConversations: boolean;
  emailEscalations: boolean;
  emailDailySummary: boolean;
  pushUrgent: boolean;
  pushOffline: boolean;
  webhookUrl: string;
  smsNotifications: boolean;
  desktopNotifications: boolean;
  soundEnabled: boolean;
  quietHours: boolean;
  quietStart: string;
  quietEnd: string;
  sms: boolean;
  phoneNumber: string;
  email: boolean;
  push: boolean;
}

interface SettingsContextType {
  companyInfo: CompanyInfo;
  aiConfig: AIConfig;
  apiKeys: APIKeys;
  securitySettings: SecuritySettings;
  notificationSettings: NotificationSettings;
  isLoading: boolean;
  updateCompanyInfo: (data: Partial<CompanyInfo>) => void;
  updateAIConfig: (data: Partial<AIConfig>) => void;
  updateAPIKeys: (data: Partial<APIKeys>) => void;
  updateSecuritySettings: (data: Partial<SecuritySettings>) => void;
  updateNotificationSettings: (data: Partial<NotificationSettings>) => void;
  saveAllSettings: () => Promise<void>;
  resetToDefaults: () => void;
}

const defaultCompanyInfo: CompanyInfo = {
  name: '',
  industry: '',
  website: '',
  description: ''
};

const defaultAIConfig: AIConfig = {
  model: 'gpt-3.5-turbo',
  temperature: 0.7,
  maxTokens: 2048,
  systemPrompt: 'You are a helpful AI assistant for our company. Please provide accurate and helpful responses to customer inquiries.'
};

const defaultAPIKeys: APIKeys = {
  openai: '',
  anthropic: '',
  google: ''
};

const defaultSecuritySettings: SecuritySettings = {
  twoFactorAuth: false,
  dataEncryption: true,
  gdprCompliance: true,
  dataRetention: '90',
  loginNotifications: true,
  sessionTimeout: '30'
};

const defaultNotificationSettings: NotificationSettings = {
  emailNewConversations: true,
  emailEscalations: true,
  emailDailySummary: false,
  pushUrgent: true,
  pushOffline: true,
  webhookUrl: '',
  smsNotifications: false,
  desktopNotifications: true,
  soundEnabled: true,
  quietHours: false,
  quietStart: '22:00',
  quietEnd: '08:00',
  sms: false,
  phoneNumber: '',
  email: true,
  push: true
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(defaultCompanyInfo);
  const [aiConfig, setAIConfig] = useState<AIConfig>(defaultAIConfig);
  const [apiKeys, setAPIKeys] = useState<APIKeys>(defaultAPIKeys);
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(defaultSecuritySettings);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(defaultNotificationSettings);
  const [isLoading, setIsLoading] = useState(false);

  const updateCompanyInfo = (data: Partial<CompanyInfo>) => {
    setCompanyInfo(prev => ({ ...prev, ...data }));
  };

  const updateAIConfig = (data: Partial<AIConfig>) => {
    setAIConfig(prev => ({ ...prev, ...data }));
  };

  const updateAPIKeys = (data: Partial<APIKeys>) => {
    setAPIKeys(prev => ({ ...prev, ...data }));
  };

  const updateSecuritySettings = (data: Partial<SecuritySettings>) => {
    setSecuritySettings(prev => ({ ...prev, ...data }));
  };

  const updateNotificationSettings = (data: Partial<NotificationSettings>) => {
    setNotificationSettings(prev => ({ ...prev, ...data }));
  };

  const saveAllSettings = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Here you would make actual API calls to save settings
      console.log('Saving settings:', {
        companyInfo,
        aiConfig,
        apiKeys,
        securitySettings,
        notificationSettings
      });
      
      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetToDefaults = () => {
    setCompanyInfo(defaultCompanyInfo);
    setAIConfig(defaultAIConfig);
    setAPIKeys(defaultAPIKeys);
    setSecuritySettings(defaultSecuritySettings);
    setNotificationSettings(defaultNotificationSettings);
    toast.info('Settings reset to defaults');
  };

  return (
    <SettingsContext.Provider
      value={{
        companyInfo,
        aiConfig,
        apiKeys,
        securitySettings,
        notificationSettings,
        isLoading,
        updateCompanyInfo,
        updateAIConfig,
        updateAPIKeys,
        updateSecuritySettings,
        updateNotificationSettings,
        saveAllSettings,
        resetToDefaults
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}