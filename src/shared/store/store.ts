import counterReducer from "./reducers/counterReducer.ts";
import { combineReducers, configureStore } from "@reduxjs/toolkit";

const rootReducer = combineReducers({
  counter: counterReducer,
});

export const createReduxStore = (preloadedState = {}) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState
  });
};
