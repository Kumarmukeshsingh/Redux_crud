import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = { userDetail: [{ id: nanoid(), name: "ram singh", age: 20 }] }

export const userDetails = createSlice({
   name: "user",
   initialState,
   reducers: {
      add: (state, action) => {
         state.userDetail.push(action.payload);
         // const user = {
         //    id: nanoid(),
         //    name: action.payload,
         //    age: action.payload,
         // }
         // state.userDetail.push(user);

      },

      removeUser: (state, action) => {
         const deleteUser = action.payload;
         state.userDetail = state.userDetail.filter((d) => d.id !== deleteUser)
      }
   }

})

export const { add, removeUser } = userDetails.actions;

export default userDetails.reducer;