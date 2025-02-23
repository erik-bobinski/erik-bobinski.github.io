import React, { createContext, useContext, useState } from 'react';
import './App.css';
import { About, Intro, Projects } from './components/index'

export const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);


export default function App() {
    const [isDarkMode, setIsDarkMode] = useState(true);

    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            <Intro />
            <About />
            <Projects />
        </ThemeContext.Provider >
    );
}