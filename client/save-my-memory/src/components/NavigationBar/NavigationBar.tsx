import { useNavigate, useLocation } from "react-router-dom";
import AiDp from "../../assets/ai-dp.svg";
import { FcReading } from "react-icons/fc";
import { BsChatDots } from "react-icons/bs";

export function NavigationBar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const isMemoryPage = location.pathname.includes("/memory");
  
  const handleNavigation = () => {
    if (isMemoryPage) {
      navigate("/");
    } else {
      navigate("/memory");
    }
  };

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <img src={AiDp} alt="AI Avatar" className="w-8 h-8" />
          <span className="ml-2 text-lg font-semibold text-gray-800">
            Memory Keeper AI Agent
          </span>
        </div>
        <button 
          onClick={handleNavigation}
          className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-xl hover:bg-gray-100 hover:border-gray-400 transition-all duration-200"
        >
          {isMemoryPage ? <BsChatDots className="text-blue-500" /> : <FcReading />}
          <span className="text-gray-800 font-medium">
            {isMemoryPage ? "Chat" : "My Memories"}
          </span>
        </button>
      </div>
    </nav>
  );
}