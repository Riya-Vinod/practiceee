import { createContext, useReducer, useEffect } from "react";
import AppReducer from "../reducer/AppReducer";
import { getToken, getDataset } from "../services/api";

export const AppContext = createContext();

const initialState = { data: [] };

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tokenRes = await getToken("YOUR_ID", "YOUR_PASS", "movies");
        const dataset = await getDataset(tokenRes.token, tokenRes.dataUrl);

        dispatch({ type: "SET_DATA", payload: dataset });
      } catch {
        // fallback (VERY IMPORTANT)
        dispatch({
          type: "SET_DATA",
          payload: [
            { id: 1, name: "Test1", status: true },
            { id: 2, name: "Test2", status: false },
          ],
        });
      }
    };

    fetchData();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};