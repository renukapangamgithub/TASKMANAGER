import React, { createContext, useContext, useReducer } from "react";
import { loginUser, registerUser } from "../services/api";

const AuthContext = createContext();

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: true, error: null };
    case "AUTH_SUCCESS":
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case "AUTH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "LOGOUT":
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return { ...state, user: null, token: null };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = async (email, password) => {
    dispatch({ type: "SET_LOADING" });
    try {
      const { data } = await loginUser({ email, password });
      dispatch({ type: "AUTH_SUCCESS", payload: data });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      dispatch({ type: "AUTH_ERROR", payload: msg });
      return { success: false, error: msg };
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: "SET_LOADING" });
    try {
      const { data } = await registerUser({ name, email, password });
      dispatch({ type: "AUTH_SUCCESS", payload: data });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed";
      dispatch({ type: "AUTH_ERROR", payload: msg });
      return { success: false, error: msg };
    }
  };

  const logout = () => dispatch({ type: "LOGOUT" });

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
