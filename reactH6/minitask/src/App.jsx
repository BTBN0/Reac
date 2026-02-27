import { useCallback, useMemo, useState } from "react";
import ChildPanel from "./components/ChildPanel";
import { slowCalculation } from "./utils/slowCalculation";

function App() {
  console.log("👨‍👩‍👧 Parent(App) render");

  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");
  const [num, setNum] = useState(1);


  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const calc = useMemo(() => {
    console.time("slowCalculation");
    const r = slowCalculation(num);
    console.timeEnd("slowCalculation");
    return r;
  }, [num]);

  const staticText = "ChildPanel is memoized + receives stable props";

  return (
    <div
      className={`mx-auto max-w-2xl p-6 space-y-4 ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"
        }`}
    >
      <h1 className="text-2xl font-bold">Task 4 — Combined Optimization</h1>

      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-xl bg-blue-600 text-white px-4 py-2"
          onClick={() => setCount((c) => c + 1)}
        >
          Count +1
        </button>

        <input
          className="rounded-xl border px-3 py-2 w-40 text-black"
          type="number"
          value={num}
          onChange={(e) => setNum(Number(e.target.value))}
        />
      </div>

      <p>Count: {count}</p>
      <p>Num: {num}</p>
      <p className="break-words">Calc result: {calc}</p>

      <ChildPanel theme={theme} onToggleTheme={toggleTheme} text={staticText} />
    </div>
    
  );
}
export default App;
