import { useCounterStore } from "../../Store/counterStore";

export default function Counter() {
  const count = useCounterStore((state) => state.count);

  const increase = useCounterStore((state) => state.increase);

  const decrease = useCounterStore((state) => state.decrease);

  const reset = useCounterStore((state) => state.reset);

  const inncreseBy = useCounterStore((state) => state.increaseBy);

  const decreaseBy = useCounterStore((state) => state.decreaseBy);
  return (
    <div className="animate-in fade-in zoom-in duration-1100 grid grid-cols-2 p-10 flex justify-center items-center gap-10 bg-gradient-to-r from-purple-500 via-blue-200 via-violet-100 to-blue-500 rounded-xl h-full w-screen">
      <h2 className="brightness-125 w-50 h-50 flex justify-center items-center font-bold text-xl bg-purple-800 ease-in-out duration-1000 transition-all hover:cursor-pointer hover:scale-110 rounded-4xl shadow-lg p-5 hover:bg-gradient-to-tr opacity-70 hover:opacity-100 from-blue-500 via-purple-500 via-cyan-500 to-cyan-100 hover:text-white">count: {count}</h2>
      <button className="brightness-125 w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 hover:cursor-pointer transition-all hover:scale-110 rounded-full shadow-lg p-5 hover:animate-spin hover:bg-gradient-to-tr opacity-70 hover:opacity-100 from-blue-500 via-purple-500 via-cyan-500 to-cyan-100 hover:text-white" onClick={increase}>+</button>
      <button className="brightness-125 w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 hover:cursor-pointer transition-all hover:scale-110 rounded-full shadow-lg p-5 hover:animate-spin hover:bg-gradient-to-tr opacity-70 hover:opacity-100 from-blue-500 via-purple-500 via-cyan-500 to-cyan-100 hover:text-white" onClick={decrease}>-</button>
      <button className="brightness-125 w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 hover:cursor-pointer transition-all hover:scale-110 rounded-full shadow-lg p-5 hover:animate-spin hover:bg-gradient-to-tr opacity-70 hover:opacity-100 from-blue-500 via-purple-500 via-cyan-500 to-cyan-100 hover:text-white" onClick={reset}>Reset</button>
      <button className="brightness-125 w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 hover:cursor-pointer transition-all hover:scale-110 rounded-full shadow-lg p-5 hover:animate-spin hover:bg-gradient-to-tr opacity-70 hover:opacity-100 from-blue-500 via-purple-500 via-cyan-500 to-cyan-100 hover:text-white" onClick={() => inncreseBy(10)}>+10</button>
      <button className="brightness-125 w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 hover:cursor-pointer transition-all hover:scale-110 rounded-full shadow-lg p-5 hover:animate-spin hover:bg-gradient-to-tr opacity-70 hover:opacity-100from-blue-500 via-purple-500 via-cyan-500 to-cyan-100 hover:text-white" onClick={() => decreaseBy(10)}>-10</button>
    </div>
  );
}
