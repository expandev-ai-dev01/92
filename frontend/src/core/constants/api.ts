/**
 * @constants API_ENDPOINTS
 * @summary API endpoint paths
 * @category api
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/security/login',
    REGISTER: '/security/register',
    LOGOUT: '/security/logout',
    REFRESH: '/security/refresh',
  },
  CAKES: {
    LIST: '/cakes',
    DETAIL: '/cakes/:id',
    CREATE: '/cakes',
    UPDATE: '/cakes/:id',
    DELETE: '/cakes/:id',
  },
  ORDERS: {
    LIST: '/orders',
    DETAIL: '/orders/:id',
    CREATE: '/orders',
    UPDATE: '/orders/:id',
    CANCEL: '/orders/:id/cancel',
  },
  CUSTOMERS: {
    PROFILE: '/customers/profile',
    UPDATE: '/customers/profile',
    ADDRESSES: '/customers/addresses',
  },
} as const;
