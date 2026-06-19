import { useTheme } from '../../context/theme-context';

export default function ButtonComponent() {
    const { toggleTheme } = useTheme();

    return (
        <button onClick={toggleTheme}>
            Toggle Theme
        </button>
    );
}