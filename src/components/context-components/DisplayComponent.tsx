import { useTheme } from '../../context/theme-context';

export default function DisplayComponent() {
    const { theme } = useTheme();

    return (
        <div style={{
            padding: '10px',
            backgroundColor: theme === 'light' ? '#fff' : '#333',
            color: theme === 'light' ? '#000' : '#fff',
            border: '1px solid #ccc',
            marginBottom: '10px'
        }}>
            The current theme is <strong>{theme}</strong>.
        </div>
    );
}