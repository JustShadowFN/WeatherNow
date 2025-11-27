import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  const handleSearch = () => {
    if (input.trim()) onSearch(input);
  };

  return (
    <div className="search-box">
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Saisir une ville..."
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button id="search-btn" onClick={handleSearch}>Rechercher</button>
    </div>
  );
}