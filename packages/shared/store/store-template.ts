import { configureStore } from '@reduxjs/toolkit'
import type { ThunkAction, Action } from '@reduxjs/toolkit'

export interface BaseStoreConfig {
  reducers: Record<string, any>
  middleware?: any[]
  devTools?: boolean
}

export const createAppStore = (config: BaseStoreConfig) => {
  return configureStore({
    reducer: config.reducers,
    middleware: (getDefaultMiddleware) =>
      config.middleware 
        ? getDefaultMiddleware().concat(...config.middleware)
        : getDefaultMiddleware(),
    devTools: config.devTools ?? true,
  })
}

export type AppStore = ReturnType<typeof createAppStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>