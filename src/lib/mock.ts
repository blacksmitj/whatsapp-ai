export interface Campaign {
  id: string;
  name: string;
  createdAt: string;
  status: 'pending' | 'blasting' | 'completed' | 'failed';
  totalRecipients: number;
}

export interface Recipient {
  id: string;
  name: string;
  phone: string;
  status: 'pending' | 'sent' | 'delivered' | 'failed';
  retryCount: number;
  errorMessage?: string;
}

export interface DashboardStats {
  total: number;
  pending: number;
  sent: number;
  delivered: number;
  failed: number;
}

export interface Setting {
  key: string;
  value: string;
  description: string;
  isSecret: boolean;
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Promo Ramadhan',
    createdAt: '2024-03-01T10:00:00Z',
    status: 'completed',
    totalRecipients: 500,
  },
  {
    id: '2',
    name: 'Flash Sale April',
    createdAt: '2024-04-05T14:30:00Z',
    status: 'blasting',
    totalRecipients: 1200,
  },
  {
    id: '3',
    name: 'Customer Survey',
    createdAt: '2024-04-10T09:15:00Z',
    status: 'pending',
    totalRecipients: 300,
  },
];

const mockRecipients: Recipient[] = [
  { id: '1', name: 'John Doe', phone: '628123456789', status: 'delivered', retryCount: 0 },
  { id: '2', name: 'Jane Smith', phone: '628987654321', status: 'sent', retryCount: 0 },
  { id: '3', name: 'Bob Johnson', phone: '628555444333', status: 'failed', retryCount: 3, errorMessage: 'Number not registered' },
  { id: '4', name: 'Alice Brown', phone: '628111222333', status: 'pending', retryCount: 0 },
];

const mockStats: DashboardStats = {
  total: 1200,
  pending: 800,
  sent: 300,
  delivered: 90,
  failed: 10,
};

const mockSettings: Setting[] = [
  {
    key: 'META_API_VERSION',
    value: 'v19.0',
    description: 'WhatsApp Business API Version',
    isSecret: false,
  },
  {
    key: 'META_PHONE_NUMBER_ID',
    value: '1029384756',
    description: 'The ID of the phone number registered in Meta Developer Portal',
    isSecret: false,
  },
  {
    key: 'META_USER_ACCESS_TOKEN',
    value: 'EAAG...xyz123',
    description: 'System User Access Token with whatsapp_business_messaging permission',
    isSecret: true,
  },
];

export async function getCampaigns(): Promise<Campaign[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockCampaigns;
}

export async function getCampaignDetail(id: string): Promise<Campaign | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockCampaigns.find((c) => c.id === id);
}

export async function getRecipients(campaignId: string): Promise<Recipient[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockRecipients;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockStats;
}

export async function getSettings(): Promise<Setting[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockSettings;
}

export const authClient = {
  signIn: {
    email: async (data: any) => {
      console.log('Mock sign in with:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { success: true };
    },
  },
};
