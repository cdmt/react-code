import { useState, useCallback, memo, ReactNode } from 'react';

interface ButtonProps {
    handleClick: () => void;
    children: ReactNode;
}

// ==========================================
// 2. Child Component (Memoized)
// ==========================================
// We explicitly type the props here so TypeScript knows 
// exactly what IntrinsicAttributes to expect.
const Button = memo(({ handleClick, children }: ButtonProps) => {
    return (
        <button
            onClick={handleClick}
            style={{ padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }}
        >
            {children}
        </button>
    );
});

// Optional: Set a display name for easier debugging in React DevTools
Button.displayName = 'Button';

// ==========================================
// 3. Parent Component
// ==========================================
export default function CounterApp() {
    const [count, setCount] = useState<number>(0);

    // useCallback keeps the exact same function reference across renders.
    // The empty dependency array [] means it is only created once on mount.
    const increment = useCallback(() => {
        setCount((prevCount) => prevCount + 1);
    }, []);

    return (
        <div >
            <h2>React useCallback</h2>
            <h2>Count: {count}</h2>

            {/* Because 'increment' is cached by useCallback and 'Button' is wrapped in memo,
        this button will NOT re-render when the count changes!
      */}
            <Button handleClick={increment}>Increment Counter</Button>
        </div>
    );
}