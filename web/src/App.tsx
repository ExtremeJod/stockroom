import { useEffect, useState } from 'react';

interface HealthStatus {
  status: string;
  service: string;
  timestamp: string;
}

export function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/v1/health')
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return (await res.json()) as HealthStatus;
      })
      .then((data) => {
        setHealth(data);
        setError(null);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'API unreachable');
      });
  }, []);

  return (
    <main className="container">
      <header className="header">
        <h1>StockRoom</h1>
        <p>Zenmark Digital — Inventory &amp; Serial Control (Release 1.0)</p>
      </header>

      <section className="card">
        <h2>API Status</h2>
        {health ? (
          <p className="ok">
            Connected: <strong>{health.status}</strong> ({health.service})
          </p>
        ) : (
          <p className="warn">
            Waiting for API at <code>/api/v1/health</code>
            {error ? ` (${error})` : ''}
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
