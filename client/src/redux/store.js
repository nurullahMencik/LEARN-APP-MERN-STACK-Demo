import { configureStore } from '@reduxjs/toolkit';
import authReducer from './reducers/authSlice';
import modalReducer from './reducers/modalSlice';
import courseReducer from './reducers/courseSlice';
import cartReducer from './reducers/cartSlice';
import myCoursesReducer from './reducers/myCoursesSlice';
import userReducer from './reducers/userSlice';
// profileSlice store'a hiç eklenmemişti; state.profile her zaman undefined'dı.
import profileReducer from './reducers/profileSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    modal: modalReducer,
    course: courseReducer,
    cart: cartReducer,
    myCourses: myCoursesReducer,
    user: userReducer,
    profile: profileReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
