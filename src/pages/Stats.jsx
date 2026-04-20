import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

export default function Stats() {
  const { state } = useContext(AppContext);

  const data = state.data || [];

  const total = data.length;
  const active = data.filter(i => i.status === true || i.status === "true").length;
  const inactive = data.filter(i => i.status === false || i.status === "false").length;

  useEffect(() => {
    window.appState = {
      total,
      active,
      inactive,
    };
  }, [total, active, inactive]);

  return (
    <div>
      <div data-testid="total-items">{total}</div>
      <div data-testid="active-items">{active}</div>
      <div data-testid="inactive-items">{inactive}</div>
    </div>
  );
}