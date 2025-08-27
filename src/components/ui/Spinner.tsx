import { useAppSelector } from "../../app/hooks";

export default function Spinner() {
  const loading = useAppSelector((state) => state.clients.loading);

  if (!loading) return null;
    return (
      <div className="flex justify-center items-center py-4 absolute inset-0 backdrop-brightness-50 backdrop-filter z-30">
        <div className="w-8 h-8 border-4 border-[#30da55] border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }
  