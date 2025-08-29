import { createCounterSlice } from '@shared/store/slice-utils'

// Product team-specific counter with initial value of 100
const counterSlice = createCounterSlice('productCounter', 100)

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions
export default counterSlice.reducer