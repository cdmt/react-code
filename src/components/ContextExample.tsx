import { ThemeProvider } from '../context/theme-context';
import DisplayComponent from './context-components/DisplayComponent';
import ButtonComponent from './context-components/ButtonComponent';


export default function ContextExample() {
    return (
        <ThemeProvider>
            <h2>React Context Example</h2>
            <DisplayComponent />
            <ButtonComponent />
        </ThemeProvider>
    );
}