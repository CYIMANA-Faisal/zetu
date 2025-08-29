import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// Common loading state interface
export interface LoadingState {
  isLoading: boolean
  error: string | null
}

// Helper to create loading state
export const createLoadingState = (): LoadingState => ({
  isLoading: false,
  error: null,
})

// Common loading reducers
export const loadingReducers = {
  setLoading: (state: LoadingState, action: PayloadAction<boolean>) => {
    state.isLoading = action.payload
    if (action.payload) {
      state.error = null
    }
  },
  setError: (state: LoadingState, action: PayloadAction<string | null>) => {
    state.error = action.payload
    state.isLoading = false
  },
  clearError: (state: LoadingState) => {
    state.error = null
  },
}

// Helper to create a basic counter slice (reusable pattern)
export const createCounterSlice = (name: string, initialValue = 0) => {
  return createSlice({
    name,
    initialState: { value: initialValue },
    reducers: {
      increment: (state) => {
        state.value += 1
      },
      decrement: (state) => {
        state.value -= 1
      },
      incrementByAmount: (state, action: PayloadAction<number>) => {
        state.value += action.payload
      },
      reset: (state) => {
        state.value = initialValue
      },
    },
  })
}