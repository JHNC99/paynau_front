import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../app/hooks";
import { removeAlert } from "../../features/alert/alertSlice";

export default function Alert() {
  const dispatch = useAppDispatch();
  const alerts = useAppSelector((state) => state.alert.alerts);

  useEffect(() => {
    alerts.forEach((alert) => {
      const timer = setTimeout(() => {
        dispatch(removeAlert(alert.id));
      }, 3000);
      return () => clearTimeout(timer);
    });
  }, [alerts, dispatch]);

  if (!alerts.length) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3">
  {alerts.map((alert) => (
    <div
      key={alert.id}
      className={`relative flex items-center gap-1 px-4 py-3 rounded-2xl shadow-lg border transition-all duration-300 ease-in-out 
        ${
          alert.type === "success"
            ? "bg-green-50 border-green-300 text-green-800"
            : alert.type === "error"
            ? "bg-red-50 border-red-300 text-red-800"
            : "bg-blue-50 border-blue-300 text-blue-800"
        }
      `}
    >
      {/* Icono */}
      <span className="text-xl">
        {alert.type === "success" && "✅"}
        {alert.type === "error" && "❌"}
        {alert.type !== "success" && alert.type !== "error" && "ℹ️"}
      </span>

      {/* Mensaje */}
      <p className="text-sm font-medium">{alert.message}</p>
    </div>
  ))}
</div>

  );
}
