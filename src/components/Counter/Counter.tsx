import { useCounterStore } from "../../Store/counterStore";

export default function Counter() {
  const count = useCounterStore((state) => state.count);

  const increase = useCounterStore((state) => state.increase);

  const decrease = useCounterStore((state) => state.decrease);

  const reset = useCounterStore((state) => state.reset);

  const inncreseBy = useCounterStore((state) => state.increaseBy);

  const decreaseBy = useCounterStore((state) => state.decreaseBy);
  return (
    <div>
      <h2>count: {count}</h2>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
      <button onClick={reset}>Reset</button>
      <button onClick={() => inncreseBy(10)}>+10</button>
      <button onClick={() => decreaseBy(10)}>-10</button>
    </div>
  );
}
