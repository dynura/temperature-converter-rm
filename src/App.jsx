import React, { useState, useEffect, useRef } from 'react';

// Custom Dropdown Component
function CustomDropdown({ label, options, value, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  // Close the dropdown when clicking anywhere outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync activeIndex with current selected value when menu opens
  useEffect(() => {
    if (isOpen) {
      const selectedIdx = options.indexOf(value);
      setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
    } else {
      setActiveIndex(-1);
    }
  }, [isOpen, value, options]);

  const selectItem = (index) => {
    const selectedOption = options[index];
    if (selectedOption) {
      onChange(selectedOption);
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  // Keyboard Navigation Router
  const handleKeyDown = (e) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen) {
          if (activeIndex >= 0) selectItem(activeIndex);
        } else {
          setIsOpen(true);
        }
        break;

      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setActiveIndex((prev) => (prev + 1) % options.length);
        }
        break;

      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
        }
        break;

      case 'Escape':
      case 'Tab':
        if (isOpen) {
          e.preventDefault();
          setIsOpen(false);
        }
        break;

      default:
        break;
    }
  };

  return (
    <div className="flex-1 min-w-[140px] w-full flex flex-col gap-1.5 relative" ref={containerRef}>
      <span className="text-[9px] font-bold uppercase tracking-widest text-mono-light-500 dark:text-mono-dark-500 pl-1">
        {label}
      </span>

      <button
        type="button"
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="w-full h-11 px-4 flex justify-between items-center text-xs font-semibold bg-mono-light-base dark:bg-mono-dark-base border border-mono-light-300 dark:border-mono-dark-300 rounded-xl text-mono-light-950 dark:text-mono-dark-950 cursor-pointer focus:outline-none focus:border-mono-light-950 dark:focus:border-mono-dark-950 focus:ring-1 focus:ring-mono-light-950 dark:focus:ring-mono-dark-950 transition-all"
      >
        <span>{value || placeholder}</span>
        <svg
          className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {/* Floating Dropdown Overlay - constrained to match parent size perfectly */}
      {isOpen && (
        <ul
          role="listbox"
          className="absolute top-full left-0 right-0 mt-1.5 bg-mono-light-base dark:bg-mono-dark-base border border-mono-light-200 dark:border-mono-dark-200 rounded-xl shadow-lg z-50 overflow-hidden"
        >
          {options.map((option, index) => {
            const isSelected = value === option;
            const isHighlighted = activeIndex === index;

            return (
              <li
                key={option}
                role="option"
                aria-selected={isSelected}
                onClick={() => selectItem(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`px-4 py-2.5 text-xs font-medium cursor-pointer transition-colors outline-none
                  ${isSelected 
                    ? 'bg-mono-light-950 dark:bg-mono-dark-950 text-mono-light-base dark:text-mono-dark-base font-bold' 
                    : isHighlighted 
                      ? 'bg-mono-light-100 dark:bg-mono-dark-100 text-mono-light-950 dark:text-mono-dark-950' 
                      : 'text-mono-light-950 dark:text-mono-dark-950'
                  }
                `}
              >
                {option}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  const [resultMessage, setResultMessage] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Sync dark theme root mutations
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Strict conversion calculation engine
  const executeConversion = (e) => {
    e.preventDefault();
    
    const num = parseFloat(inputValue);
    if (isNaN(num)) return;

    if (fromUnit === toUnit) {
      setResultMessage(`${num} ${fromUnit} is ${num} ${toUnit}`);
      return;
    }

    let celsiusValue = num;

    // Normalize input values straight into Celsius
    if (fromUnit === 'Fahrenheit') {
      celsiusValue = (num - 32) * 5 / 9;
    } else if (fromUnit === 'Kelvin') {
      celsiusValue = num - 273.15;
    }

    // Compute target unit metrics out of Celsius baseline
    let finalOutput = celsiusValue;
    if (toUnit === 'Fahrenheit') {
      finalOutput = (celsiusValue * 9 / 5) + 32;
    } else if (toUnit === 'Kelvin') {
      finalOutput = celsiusValue + 273.15;
    }

    // Format output layout string, clamping floating fractions to 2 decimals
    const formattedOutput = Number(finalOutput.toFixed(2));
    setResultMessage(`${num} ${fromUnit} is ${formattedOutput} ${toUnit}`);
  };

  const isSubmissionBlocked = !inputValue || !fromUnit || !toUnit;
  const unitOptions = ['Celsius', 'Fahrenheit', 'Kelvin'];

  return (
    <div className="min-h-screen bg-mono-light-base dark:bg-mono-dark-base text-mono-light-950 dark:text-mono-dark-950 flex flex-col justify-between font-sans transition-colors duration-200">
      
      {/* Structural Header Block */}
      <header className="border-b border-mono-light-200 dark:border-mono-dark-200 py-4 px-6 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <h1 className="text-xs font-black tracking-widest uppercase">CONVERT ENGINE | TEMP</h1>
        </div>
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="border border-mono-light-300 dark:border-mono-dark-300 text-[8px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-lg hover:border-mono-light-900 dark:hover:border-mono-dark-950 cursor-pointer transition-colors"
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </header>

      {/* Primary Application Workstation viewport */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl border border-mono-light-200 dark:border-mono-dark-200 p-8 rounded-2xl shadow-sm bg-mono-light-50 dark:bg-mono-dark-50">
          
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight mb-1 text-mono-light-950 dark:text-mono-dark-950">Temperature Converter</h2>
            <p className="text-xs text-mono-light-500 dark:text-mono-dark-500 tracking-wider">
              Enter the temperature, select units and submit
            </p>
          </div>

          <form onSubmit={executeConversion} className="flex flex-col md:flex-row gap-4 items-end">
            
            {/* Value Digit Input Module */}
            <div className="flex-1 min-w-[120px] w-full flex flex-col gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-widest text-mono-light-500 dark:text-mono-dark-500 pl-1">
                Degrees
              </span>
              <input
                type="number"
                step="any"
                placeholder="0.00"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full h-11 px-4 text-xs font-semibold bg-mono-light-base dark:bg-mono-dark-base border border-mono-light-300 dark:border-mono-dark-300 rounded-xl focus:outline-none focus:border-mono-light-950 dark:focus:border-mono-dark-950 focus:ring-1 focus:ring-mono-light-950 dark:focus:ring-mono-dark-950 transition-colors"
              />
            </div>

            {/* Source Origin Select Node */}
            <CustomDropdown
              label="From"
              options={unitOptions}
              value={fromUnit}
              onChange={setFromUnit}
              placeholder="Choose Unit..."
            />

            {/* Target Outflow Select Node */}
            <CustomDropdown
              label="To"
              options={unitOptions}
              value={toUnit}
              onChange={setToUnit}
              placeholder="Choose Unit..."
            />

            {/* Submit button with explicit text color overrides */}
            <button
              type="submit"
              disabled={isSubmissionBlocked}
              className="h-11 w-full md:w-auto px-6 text-xs font-bold tracking-widest rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed uppercase cursor-pointer
                bg-mono-light-950 dark:bg-mono-dark-950 
                text-mono-light-base dark:text-mono-dark-base 
                hover:opacity-90"
            >
              Convert
            </button>
          </form>

          {/* Metric Presentation Terminal Output */}
          {resultMessage && (
            <div className="mt-8 pt-6 border-t border-mono-light-200 dark:border-mono-dark-200 flex flex-col justify-center items-start">
              <span className="text-[9px] text-mono-light-400 dark:text-mono-dark-400 font-bold uppercase tracking-widest mb-1.5">RESULT</span>
              <p className="text-lg font-bold text-mono-light-950 dark:text-mono-dark-950 tracking-tight">
                {resultMessage}
              </p>
            </div>
          )}

        </div>
      </main>

      {/* Structural Infrastructure Footer Slate */}
      <footer className="border-t border-mono-light-200 dark:border-mono-dark-200 py-4 text-center shrink-0">
        <span className="text-[9px] tracking-widest text-mono-light-400 dark:text-mono-dark-400 uppercase font-mono font-bold">
          TEMPERATURE TRANS-PARSER INFRASTRUCTURE V1.1
        </span>
      </footer>

    </div>
  );
}