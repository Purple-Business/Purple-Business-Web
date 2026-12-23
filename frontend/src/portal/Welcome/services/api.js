const API_BASE_URL = process.env.REACT_APP_API_URL;
const USE_MOCK = (process.env.REACT_APP_USE_MOCK !== 'false');
const ENDPOINTS = {
  merchantProfile: '/api/merchant/profile',
  aiAutomations: '/api/merchant/ai-automations',
  menuItemStatus: (id) => `/api/menu/items/${encodeURIComponent(id)}/toggle-status`,
  reviewReply: (id) => `/api/reviews/${encodeURIComponent(id)}/reply`,
  merchantLegal: '/api/merchant/legal',
  posSync: '/api/pos/sync',
};

let mockState;

async function request(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_URL is not configured');
  }

  const token = localStorage.getItem('auth_token') || process.env.REACT_APP_DEV_TOKEN;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem('auth_token');
    throw new Error('Session expired');
  }
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  if (response.status === 204) return null;
  return response.json();
}

async function getMockState() {
  if (!mockState) {
    const { merchantData } = await import('../data/mockData');
    mockState = merchantData;
  }
  return mockState;
}

async function mockResponse() {
  return JSON.parse(JSON.stringify(await getMockState()));
}

export const businessApi = {
  async getMerchantProfile() {
    if (USE_MOCK) return mockResponse();
    return request(ENDPOINTS.merchantProfile);
  },

  async updateProfileDetails(updates) {
    if (USE_MOCK) {
      const current = await getMockState();
      mockState = { ...current, ...updates };
      return mockResponse();
    }
    return request(ENDPOINTS.merchantProfile, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  async updateOptimizationScore(score) {
    if (USE_MOCK) {
      const current = await getMockState();
      mockState = { ...current, profileOptimizationScore: score };
      return mockResponse();
    }
    return request(ENDPOINTS.merchantProfile, {
      method: 'PATCH',
      body: JSON.stringify({ profileOptimizationScore: score }),
    });
  },

  async toggleAiFeature(featureKey, enabled) {
    if (USE_MOCK) {
      const current = await getMockState();
      mockState = {
        ...current,
        aiAutomations: { ...current.aiAutomations, [featureKey]: enabled },
      };
      return mockResponse();
    }
    return request(ENDPOINTS.aiAutomations, {
      method: 'PATCH',
      body: JSON.stringify({ [featureKey]: enabled }),
    });
  },

  async toggleProductAvailability(productId) {
    if (USE_MOCK) {
      const current = await getMockState();
      mockState = {
        ...current,
        products: current.products.map((product) => {
          if (product.id !== productId) return product;
          const status = product.status === 'paused' ? 'available' : 'paused';
          return {
            ...product,
            status,
            statusLabel: status === 'paused' ? 'Paused / 86-ed' : undefined,
          };
        }),
      };
      return mockResponse();
    }
    return request(ENDPOINTS.menuItemStatus(productId), { method: 'POST' });
  },

  async replyToReview(reviewId, replyText) {
    if (USE_MOCK) {
      const current = await getMockState();
      mockState = {
        ...current,
        reviews: {
          ...current.reviews,
          unansweredReviews: Math.max(0, current.reviews.unansweredReviews - 1),
        },
      };
      return mockResponse();
    }
    return request(ENDPOINTS.reviewReply(reviewId), {
      method: 'POST',
      body: JSON.stringify({ replyText }),
    });
  },

  async updateLegalCredentials(legalPayload) {
    if (USE_MOCK) {
      const current = await getMockState();
      mockState = { ...current, legal: { ...current.legal, ...legalPayload } };
      return mockResponse();
    }
    return request(ENDPOINTS.merchantLegal, {
      method: 'PUT',
      body: JSON.stringify(legalPayload),
    });
  },

  async syncPosTelemetry() {
    if (USE_MOCK) {
      return {
        syncedAt: new Date().toISOString(),
        ordersCount: 68,
        grossSales: 27840,
        status: 'Active (Petpooja POS)',
      };
    }
    return request(ENDPOINTS.posSync, { method: 'POST' });
  },

  async resetToDefault() {
    if (USE_MOCK) {
      const { merchantData } = await import('../data/mockData');
      mockState = merchantData;
      return mockResponse();
    }
    return request(ENDPOINTS.merchantProfile);
  },
};
