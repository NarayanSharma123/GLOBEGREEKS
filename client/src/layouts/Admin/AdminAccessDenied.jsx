import { FaSkullCrossbones } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function AdminAccessDenied() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-35 lg:pt-32 pb-10 flex items-center justify-center bg-black px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950 to-black opacity-80"></div>

      <div className="relative bg-black/80 border border-red-700 shadow-[0_0_40px_rgba(255,0,0,0.4)] rounded-2xl p-10 max-w-lg w-full text-center backdrop-blur-md">
        <div className="flex justify-center mb-6">
          <div className="bg-red-900/40 p-6 rounded-full border border-red-600">
            <FaSkullCrossbones className="text-red-500 text-5xl animate-pulse" />
          </div>
        </div>

        <h1 className="text-4xl font-extrabold text-red-500 tracking-widest mb-3">
          ACCESS DENIED
        </h1>

        <p className="text-red-200 text-sm mb-8 leading-relaxed">
          WARNING: Unauthorized attempt detected. This area is restricted to
          administrators only. Your activity has been logged and monitored.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 cursor-pointer bg-red-600 text-white rounded-md hover:bg-red-700 transition shadow-lg shadow-red-900"
          >
            Exit Area
          </button>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 cursor-pointer border border-red-600 text-red-400 rounded-md hover:bg-red-900/40 transition"
          >
            Go Back
          </button>
        </div>

        <p className="text-xs text-red-500 mt-8 tracking-widest">
          ERROR 403 • ADMIN PERMISSION REQUIRED
        </p>
      </div>
    </div>
  );
}
