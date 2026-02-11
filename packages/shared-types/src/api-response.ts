// Type for a user object returned by API
export interface User {
  id: string;
  name: string;
  email: string;
  created_at: Date;
}

// Type for API response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}