import { useCounterStore } from "../../Store/counterStore";

export default function Counter() {
  const count = useCounterStore((state) => state.count);

  const increase = useCounterStore((state) => state.increase);

  const decrease = useCounterStore((state) => state.decrease);

  const reset = useCounterStore((state) => state.reset);

  const inncreseBy = useCounterStore((state) => state.increaseBy);

  const decreaseBy = useCounterStore((state) => state.decreaseBy);
  return (
    <div className="grid grid-cols-2 p-10 flex justify-center items-center gap-10 bg-violet-400 rounded-xl h-full w-screen">
      <h2 className="w-50 h-50 flex justify-center items-center font-bold text-xl bg-purple-800 ease-in-out duration-1000 transition-all hover:scale-110 rounded-md shadow-lg p-5 hover:bg-gradient-to-r from-blue-500 via-purple-500 via-cyan-500 to-cyan-200 hover:text-white">count: {count}</h2>
      <button className="w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 transition-all hover:scale-110 rounded-md shadow-lg p-5 hover:bg-gradient-to-r from-blue-500 via-purple-500 via-cyan-500 to-cyan-200 hover:text-white" onClick={increase}>+</button>
      <button className="w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 transition-all hover:scale-110 rounded-md shadow-lg p-5 hover:bg-gradient-to-r from-blue-500 via-purple-500 via-cyan-500 to-cyan-200 hover:text-white" onClick={decrease}>-</button>
      <button className="w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 transition-all hover:scale-110 rounded-md shadow-lg p-5 hover:bg-gradient-to-r from-blue-500 via-purple-500 via-cyan-500 to-cyan-200 hover:text-white" onClick={reset}>Reset</button>
      <button className="w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 transition-all hover:scale-110 rounded-md shadow-lg p-5 hover:bg-gradient-to-r from-blue-500 via-purple-500 via-cyan-500 to-cyan-200 hover:text-white" onClick={() => inncreseBy(10)}>+10</button>
      <button className="w-50 h-50 text-shadow-lg font-bold text-xl font-bold text-xl bg-purple-800 ease-in-out duration-1000 transition-all hover:scale-110 rounded-md shadow-lg p-5 hover:bg-gradient-to-r from-blue-500 via-purple-500 via-cyan-500 to-cyan-200 hover:text-white" onClick={() => decreaseBy(10)}>-10</button>
    </div>
  );
}
