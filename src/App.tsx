import { useWindowScroll } from "react-use";
import { Home } from "./pages/Home";
import { FaArrowUp } from "react-icons/fa";

function App() {
  const { y } = useWindowScroll();
  return (
    <div className="px-5 bg-background min-h-screen">
      <Home />
      {y > 200 && (
        <button
          onClick={() =>
            window.scroll({
              top: 0,
              behavior: "smooth",
            })
          }
          className="animate-bounce fixed bottom-5 right-2  bg-black w-12 h-12 rounded-full flex items-center justify-center"
        >
          <FaArrowUp size={22} className="text-white" />
        </button>
      )}
    </div>
  );
}

export default App;
