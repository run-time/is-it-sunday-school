import React, { ReactNode }  from "react";
import { data, appInitialState, appReducer } from "./AppReducer";

const AppStateContext = React.createContext(appInitialState);
const AppDispatchContext = React.createContext(appReducer);

interface AppProviderProps {
  children: ReactNode; 
}

const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = React.useReducer(appReducer, appInitialState);
  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

function useAppState() {
  const context = React.useContext(AppStateContext);
  if (context === undefined) {
    throw new Error("ERROR: useAppState must be used inside of AppProvider");
  }
  return context;
}

function useAppDispatch() {
  const context = React.useContext(AppDispatchContext);
  if (context === undefined) {
    throw new Error("ERROR: useAppDispatch must be used inside of AppProvider");
  }
  return context;
}

export { AppProvider, useAppState, useAppDispatch, data };
