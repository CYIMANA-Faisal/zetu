import { createCounterSlice } from '@shared/store/slice-utils'

// Customer-specific counter with initial value of 0
const counterSlice = createCounterSlice('customerCounter', 0)

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions
export default counterSlice.reducer