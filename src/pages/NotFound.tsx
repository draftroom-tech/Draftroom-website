import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-dr-bg relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dr-accent/30 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-dr-accent2/25 rounded-full blur-[140px] animate-pulse-slower" />
      </div>

      <div className="text-center relative z-10 px-4">
        <h1 className="mb-8 text-8xl md:text-9xl font-heading uppercase text-gradient glow-text">404</h1>
        <p className="mb-8 text-xl md:text-2xl text-dr-text">Oops! This page doesn't exist</p>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-4 bg-gradient-to-r from-dr-accent to-dr-accent2 text-white font-heading text-sm tracking-wider uppercase rounded-full hover:shadow-glow-lg transition-all duration-300 hover:scale-105"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
