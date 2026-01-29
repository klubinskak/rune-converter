"use client";
import React, { useState, useRef } from 'react';
import { Download } from 'lucide-react';

// Type definitions for runic paths
type UnitValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type TenValue = 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90;
type HundredValue = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
type ThousandValue = 1000 | 2000 | 3000 | 4000 | 5000 | 6000 | 7000 | 8000 | 9000;

type RunePaths = {
  units: Record<UnitValue, string>;
  tens: Record<TenValue, string>;
  hundreds: Record<HundredValue, string>;
  thousands: Record<ThousandValue, string>;
};

type RuneType = 'units' | 'tens' | 'hundreds' | 'thousands';

interface Rune {
  value: number;
  type: RuneType;
  path: string;
}

// SVG path data for each runic symbol
const runesPaths: RunePaths = {
  units: {
    1: "M10 5 L10 45", // |
    2: "M10 5 L10 45 M15 15 L15 35", // ᚢ
    3: "M10 5 L10 45 M15 20 L22 20 M15 30 L22 30", // ᚾ
    4: "M10 5 L10 45 M10 20 L20 15 M10 30 L20 35", // ᚱ
    5: "M10 5 L10 45 M10 15 L20 25 M10 35 L20 25", // ᛈ
    6: "M10 5 L10 25 M10 25 L20 25 M20 25 L20 45", // ᛁᛁ
    7: "M10 5 L10 45 M10 15 L20 15 M10 25 L20 25 M10 35 L20 35", // ᛊ
    8: "M10 5 L10 45 M5 10 L15 10 M5 40 L15 40", // ᛏ
    9: "M10 5 L10 45 M10 15 L20 15 L20 25 L10 25 M10 30 L20 30 L20 40 L10 40", // ᛒ
  },
  tens: {
    10: "M15 5 L15 45", // |
    20: "M10 5 L10 45 M15 15 L15 35", // ᚢ
    30: "M10 5 L20 5 L20 45 L10 45", // ᛁ
    40: "M15 5 L15 45 M15 20 L25 15 M15 30 L25 35", // ᚱ
    50: "M15 5 L15 45 M15 15 L25 25 M15 35 L25 25", // ᛈ
    60: "M15 5 L15 25 M15 25 L25 25 M25 25 L25 45", // ᛁᛁ
    70: "M15 5 L15 45 M20 20 L27 20 M20 30 L27 30", // ᚾ
    80: "M15 5 L25 5 M20 5 L20 45", // ᛏ
    90: "M15 5 L25 5 M20 5 L20 45 M20 25 L30 25", // ᚱ
  },
  hundreds: {
    100: "M10 5 L25 45", // ᛚ
    200: "M10 5 L10 45 M15 15 L15 35", // ᚢ
    300: "M10 5 L25 45 M15 5 L30 45", // ᛚ
    400: "M10 5 L25 45 M15 10 L25 10", // ᛚ
    500: "M10 5 L10 30 L25 45", // ᛚ
    600: "M10 5 L10 30 L25 45 M30 15 L30 45", // ᛚᛁ
    700: "M10 5 L25 45 M10 20 L20 20", // ᛚ
    800: "M10 5 L25 45 M10 30 L20 30", // ᛚ
    900: "M10 5 L25 45 M15 5 L30 45 M20 5 L35 45", // ᛚ
  },
  thousands: {
    1000: "M15 5 L15 30 M10 30 L20 45", // ᛃ
    2000: "M10 5 L10 45 M15 15 L15 35", // ᚢ
    3000: "M10 5 L10 45 M20 15 L20 35", // ᚾ
    4000: "M15 5 L15 30 M10 30 L20 45 M15 15 L25 15", // ᛃ
    5000: "M15 5 L15 30 M8 30 L22 45", // ᛃ
    6000: "M15 5 L15 30 M10 30 L20 45 M25 20 L25 45 M30 20 L30 45", // ᛃᛁᛁ
    7000: "M15 5 L15 30 M10 30 L20 45 M15 20 L25 20", // ᛃ
    8000: "M15 5 L15 30 M10 30 L20 45 M25 5 L35 45", // ᛃᛚ
    9000: "M15 5 L15 30 M10 30 L20 45 M25 10 L35 10", // ᛃ
  }
};

const Converter = () => {
  const [number, setNumber] = useState<string>('');
  const [error, setError] = useState<string>('');
  const svgRef = useRef<SVGSVGElement>(null);

  const convertToRunes = (num: number): Rune[] => {
    if (!num || num < 1 || num > 9999) return [];

    const thousands = Math.floor(num / 1000);
    const hundreds = Math.floor((num % 1000) / 100);
    const tens = Math.floor((num % 100) / 10);
    const units = num % 10;

    const runes: Rune[] = [];

    if (thousands > 0) {
      const thousandValue = (thousands * 1000) as ThousandValue;
      runes.push({ value: thousandValue, type: 'thousands', path: runesPaths.thousands[thousandValue] });
    }
    if (hundreds > 0) {
      const hundredValue = (hundreds * 100) as HundredValue;
      runes.push({ value: hundredValue, type: 'hundreds', path: runesPaths.hundreds[hundredValue] });
    }
    if (tens > 0) {
      const tenValue = (tens * 10) as TenValue;
      runes.push({ value: tenValue, type: 'tens', path: runesPaths.tens[tenValue] });
    }
    if (units > 0) {
      const unitValue = units as UnitValue;
      runes.push({ value: unitValue, type: 'units', path: runesPaths.units[unitValue] });
    }

    return runes;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNumber(value);

    if (value === '') {
      setError('');
      return;
    }

    const num = parseInt(value, 10);

    if (isNaN(num) || num < 1 || num > 9999) {
      setError('Please enter a number between 1 and 9999');
    } else {
      setError('');
    }
  };

  const downloadSVG = (): void => {
    if (!svgRef.current) return;

    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `runic-${number}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const runes: Rune[] = number && !error ? convertToRunes(parseInt(number, 10)) : [];

  return (
    <div className="flex justify-center items-center flex-col gap-12">
      <div className="flex flex-col gap-6 text-center">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Runic Number Converter
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Convert decimal numbers (1-9999) to ancient runic numerals
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-2xl">
        <div>
          <input
            id="number"
            type="number"
            min="1"
            max="9999"
            value={number}
            onChange={handleInputChange}
            placeholder="Enter a number (1-9999)"
            className="border-1 rounded-full p-3 w-full"
          />
          {error && (
            <p className="mt-2 text-red-500 text-sm text-center">{error}</p>
          )}
        </div>

        {runes.length > 0 && (
          <div className="flex flex-col gap-6 mt-4">
            <div className="border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
                  Runic Representation
                </h2>
                <button
                  onClick={downloadSVG}
                  className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-full transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
                >
                  <Download size={18} />
                  Download SVG
                </button>
              </div>

              <div className="flex justify-center">
                <svg
                  ref={svgRef}
                  width={runes.length * 60}
                  height="80"
                  viewBox={`0 0 ${runes.length * 60} 80`}
                  className="border rounded-lg p-4"
                >
                  {runes.map((rune, index) => (
                    <g key={index} transform={`translate(${index * 60 + 10}, 15)`}>
                      <path
                        d={rune.path}
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        className="text-black dark:text-zinc-50"
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            <div className="border rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-black dark:text-zinc-50 mb-3">
                Breakdown
              </h3>
              <div className="flex flex-col gap-2">
                {runes.map((rune, index) => (
                  <div key={index} className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                    <span className="font-mono border rounded px-3 py-1">
                      {rune.value}
                    </span>
                    <span className="text-sm">
                      ({rune.type})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {!number && (
          <div className="text-center text-zinc-600 dark:text-zinc-400 py-12">
            <p className="text-lg">
              Enter a number to see its runic representation
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Converter;
