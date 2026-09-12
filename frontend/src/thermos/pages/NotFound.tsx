import { AlertCircle, Home } from "lucide-react";

export default function NotFound() {
  const handleGoHome = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#070a08] text-white">
      <div className="w-full max-w-lg mx-4 shadow-2xl border border-[#1a2620] bg-[#0c120f]/90 backdrop-blur-md rounded-lg p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-red-500/20 rounded-full animate-pulse" />
              <AlertCircle className="relative h-16 w-16 text-red-500" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">404</h1>

          <h2 className="text-xl font-semibold text-[#83948a] mb-4">
            Coordinates Not Found
          </h2>

          <p className="text-[#83948a] mb-8 leading-relaxed text-sm">
            The target anomaly or page cannot be resolved.
            <br />
            It may have been relocated or offline.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleGoHome}
              className="bg-[#1f5747] hover:bg-[#286e5a] text-white px-6 py-2.5 rounded transition-all duration-200 shadow-md hover:shadow-lg border border-[#2e7a63] font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center cursor-pointer"
            >
              <Home className="w-4 h-4 mr-2" />
              Return to Story
            </button>
          </div>
      </div>
    </div>
  );
}
