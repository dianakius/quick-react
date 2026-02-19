import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Quick React</h1>
      <article className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </article>
    </>
  );
}

export default Counter;
