import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import localForage from 'localforage'

interface User {
  id: string
  name: string
  email: string
  login?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
  isAuthenticated: boolean
}

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
}

// Login
export const login = createAsyncThunk(
  'auth/login',
  async ({ login: userLogin, password }: { login: string; password: string }, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (userLogin === 'admin' && password === 'admin') {
        const user = { 
          id: '1', 
          name: 'Admin User', 
          email: 'admin@example.com', 
          login: 'admin' 
        }
        const token = 'mock-jwt-token-12345'
        
        await localForage.setItem('token', token)
        await localForage.setItem('user', user)
        
        return { user, token }
      }
      throw new Error('Неверный логин или пароль')
    } catch (error: any) {
      return rejectWithValue(error.message || 'Ошибка входа')
    }
  }
)

// Register
export const register = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }: { name: string; email: string; password: string }, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      if (!name || !email || !password) {
        throw new Error('Все поля обязательны')
      }
      if (password.length < 6) {
        throw new Error('Пароль должен содержать минимум 6 символов')
      }
      
      return {
        success: true,
        message: 'Регистрация успешна. Проверьте email для подтверждения.'
      }
    } catch (error: any) {
      return rejectWithValue(error.message || 'Ошибка регистрации')
    }
  }
)

// Forgot Password
export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (email: string, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (!email) {
        throw new Error('Email обязателен')
      }
      
      return {
        success: true,
        message: 'Инструкции по восстановлению пароля отправлены на ваш email'
      }
    } catch (error: any) {
      return rejectWithValue(error.message || 'Ошибка восстановления пароля')
    }
  }
)

// Logout
export const logout = createAsyncThunk('auth/logout', async () => {
  await localForage.removeItem('token')
  await localForage.removeItem('user')
})

// Check Auth
export const checkAuth = createAsyncThunk('auth/checkAuth', async () => {
  const token = await localForage.getItem<string>('token')
  const user = await localForage.getItem<User>('user')
  
  if (token && user) {
    return { token, user }
  }
  throw new Error('Не авторизован')
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<{ user: User; token: string }>) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = false
        state.error = action.payload as string
      })
      
      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state) => {
        state.isLoading = false
        state.error = null
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false
        state.error = null
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.error = null
      })
      
      // Check Auth
      .addCase(checkAuth.pending, (state) => {
        state.isLoading = true
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(checkAuth.rejected, (state) => {
        state.isLoading = false
        state.isAuthenticated = false
        state.user = null
        state.token = null
        state.error = null
      })
  },
})

export const { clearError } = authSlice.actions
export default authSlice.reducer