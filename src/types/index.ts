export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description?: string;
  client?: string;
  date?: string;
  link?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  image: string;
  social?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface Testimonial {
  id: number;
  name: string;
  profession: string;
  text: string;
  image: string;
  rating?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  login?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface CallbackForm {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginForm {
  login: string;
  password: string;
}