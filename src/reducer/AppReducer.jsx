export default function AppReducer(state, action) {
  switch (action.type) {
    case "SET_DATA":
      return { ...state, data: action.payload };

    case "DELETE":
      return {
        ...state,
        data: state.data.filter((i) => i.id !== action.payload),
      };

    case "TOGGLE":
      return {
        ...state,
        data: state.data.map((i) =>
          i.id === action.payload ? { ...i, status: !i.status } : i
        ),
      };

    default:
      return state;
  }
}