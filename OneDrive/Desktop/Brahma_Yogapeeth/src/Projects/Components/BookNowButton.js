import { useNavigate } from "react-router-dom";

export default function BookNowButton({ children = "Join Class", className = "" }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate("/BookNowForm")}
      className={`bg-pink-700 text-white py-1 px-10 rounded-full hover:bg-pink-800 transition w-fit ${className}`}
    >             
      {children}
    </button>
  );
}
