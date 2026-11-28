/**
 * Centralized Backend REST API Endpoint Manifest
 * Single source of truth for all backend API URLs in Mytherion.
 */

export const apiRoutes = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
    me: '/api/auth/me',
    verifyEmail: '/api/auth/verify-email',
    resendVerification: '/api/auth/resend-verification',
  },
  health: '/api/health',
  users: {
    list: '/api/user',
    detail: (userId: string | number) => `/api/user/${userId}`,
  },
  projects: {
    list: '/api/projects',
    create: '/api/projects',
    /** Distinct genres of the current user's projects. */
    genres: '/api/projects/genres',
    detail: (projectId: string) => `/api/projects/${projectId}`,
    stats: (projectId: string) => `/api/projects/${projectId}/stats`,
    /** The whole project as a zip of Markdown files and images. */
    export: (projectId: string) => `/api/projects/${projectId}/export`,
  },
  entries: {
    list: (projectId: string) => `/api/projects/${projectId}/entries`,
    create: (projectId: string) => `/api/projects/${projectId}/entries`,
    detail: (projectId: string, entryId: string) => `/api/projects/${projectId}/entries/${entryId}`,
    thumbnail: (projectId: string, entryId: string) => `/api/projects/${projectId}/entries/${entryId}/thumbnail`,
  },
  codex: {
    templates: '/api/codex/templates',
  },
  dashboard: {
    stats: '/api/dashboard/stats',
    projectStats: (projectId: string) => `/api/projects/${projectId}/dashboard/stats`,
  },
  storage: {
    upload: '/api/storage/upload',
    file: (filename: string) => `/api/storage/${filename}`,
  },
} as const;

export default apiRoutes;
