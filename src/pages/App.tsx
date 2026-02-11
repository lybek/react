import React, { useState } from 'react';
import { fetchNextLetter } from '../api/api';

export default function App() {
  const [letters, setLetters] = useState<string[]>([]);

  async function onClick() {
    const nextLetter = await fetchNextLetter();
    letters.push(nextLetter);
    setLetters(letters);
  }

  return (
    <>
      <h2>Lorem Ipsum generator</h2>
      <button onClick={onClick}>
        Get next letter
      </button>
      <p>
        {letters.join('')}
      </p>
    </>
  );
}
