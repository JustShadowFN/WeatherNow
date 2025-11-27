export default function HistoryList({ history, onSelect }) {
  return (
    <div className="history-container">
      <h2>Dernières recherches</h2>
      <ul id="history-list">
        {history.map((city, index) => (
          <li key={index} onClick={() => onSelect(city)}>
            {city}
          </li>
        ))}
      </ul>
    </div>
  );
}