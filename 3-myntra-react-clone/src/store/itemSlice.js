import {createSlice } from "@reduxjs/toolkit"


const itemSlice = createSlice({
    name: 'items',
    initialState:[],
    reducers:{
        addInitialItems:(state, action)=>{
            return action.payload
        }
    }
})



export const itemActions = itemSlice.actions
export default itemSlice;



/*
EG: createSlice function return 
counterSlice = {
  name: "counter",           // the name you gave
  reducer: function,         // the reducer function that handles all actions in this slice
  actions: {                  // auto-generated action creators
    increment: () => ({ type: "counter/increment" }),
    decrement: () => ({ type: "counter/decrement" }),
    add: (payload) => ({ type: "counter/add", payload }),
    subtract: (payload) => ({ type: "counter/subtract", payload })
  },
  caseReducers: {             // the original reducer functions you wrote (mutable style)
    increment: (state) => { state.counterVal++ },
    decrement: (state) => { state.counterVal-- },
    add: (state, action) => { state.counterVal += Number(action.payload) },
    subtract: (state, action) => { state.counterVal -= Number(action.payload) }
  }
};

*/