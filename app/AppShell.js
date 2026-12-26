'use client';

import { createContext, useContext, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const NumberContext = createContext({
  isOdd: false,
});

export function useNumberCondition() {
  return useContext(NumberContext);
}

export default function AppShell({ children }) {
  const [numberValue, setNumberValue] = useState('');
  const router = useRouter();

  const parsedNumber = Number(numberValue);
  const isOdd =
    numberValue.trim() !== '' &&
    !Number.isNaN(parsedNumber) &&
    Number.isInteger(parsedNumber) &&
    Math.abs(parsedNumber % 2) === 1;

  const handleProtectedClick = (event) => {
    if (!isOdd) {
      event.preventDefault();
    }
  };

  const handleCheckboxChange = (event) => {
    if (event.target.checked) {
      router.push('/subtask4');
    }
  };

  return (
    <NumberContext.Provider value={{ isOdd }}>
      <div>
        <h1 className="mb-4">React Practical</h1>
        <h2 className="mb-3">The topic {`'Routes'`}</h2>
        <div>
          <Link
            href="/subtask3"
            className="text-blue-500 underline"
            onClick={handleProtectedClick}
          >
            Show protected information if
          </Link>{' '}
          <input
            type="number"
            className="border w-20"
            value={numberValue}
            onChange={(e) => setNumberValue(e.target.value)}
          />{' '}
          is odd
        </div>
        <div>
          Go to the component programmatically, by checking the box:{' '}
          <input type="checkbox" onChange={handleCheckboxChange} />
        </div>
        {children}
      </div>
    </NumberContext.Provider>
  );
}
