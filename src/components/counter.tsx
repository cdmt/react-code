import useCounter from "../hooks/useCounter"

function Counter() {
    const { count, increment, decrement, reset } = useCounter(10)

    return (
        <>
            <h2>React custom hook </h2>
            <p>{count}</p>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>reset</button>
        </>
    )
}

export default Counter