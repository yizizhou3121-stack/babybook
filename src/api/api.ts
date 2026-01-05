import * as SecureStore from 'expo-secure-store';

const API_URL = 'https://familyjournal-1.preview.emergentagent.com';

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_URL;
  }

  async getToken(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync('babybook_token');
    } catch {
      return null;
    }
  }

  async setToken(token: string): Promise<void> {
    await SecureStore.setItemAsync('babybook_token', token);
  }

  async removeToken(): Promise<void> {
    await SecureStore.deleteItemAsync('babybook_token');
  }

  async request(endpoint: string, options: RequestInit = {}): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;
    const token = await this.getToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, { ...options, headers });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || data.message || 'Request failed');
    }
    return data;
  }

  // Auth
  async sendOTP(phone: string) {
    return this.request('/api/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  }

  async verifyOTP(phone: string, code: string) {
    const response = await this.request('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, code }),
    });
    if (response.success && response.token) {
      await this.setToken(response.token);
    }
    return response;
  }

  async getCurrentUser() {
    const token = await this.getToken();
    if (!token) return null;
    return this.request(`/api/auth/me?token=${token}`);
  }

  // Babies
  async getBabies() {
    return this.request('/api/babies/');
  }

  async createBaby(data: any) {
    return this.request('/api/babies/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateBaby(id: string, data: any) {
    return this.request(`/api/babies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteBaby(id: string) {
    return this.request(`/api/babies/${id}`, { method: 'DELETE' });
  }

  // Timeline
  async getTimelinePosts(babyId: string) {
    return this.request(`/api/timeline/?baby_id=${babyId}`);
  }

  async createTimelinePost(data: any) {
    return this.request('/api/timeline/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Growth
  async getGrowthRecords(babyId: string) {
    return this.request(`/api/growth/?baby_id=${babyId}`);
  }

  async createGrowthRecord(data: any) {
    return this.request('/api/growth/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Milestones
  async getMilestones(babyId: string) {
    return this.request(`/api/milestones/?baby_id=${babyId}`);
  }

  async createMilestone(data: any) {
    return this.request('/api/milestones/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

const api = new ApiService();
export { api };
export default api;

