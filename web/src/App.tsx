import { useEffect, useState } from 'react';

interface HealthStatus {
    status: 'ok' | 'degraded';
    service: string;
    checks: {
        postgres: 'up' | 'down';
        redis: 'up' | 'down';
    };
    timestamp: string;
}

export function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/v1/health')
      .then(async (res) => {
        if (!res.ok && res.status !== 503) {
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
        <div>
            <p className={health.status === 'ok' ? 'ok' : 'warn'}>
                API: <strong>{health.status}</strong>
            </p>

            <p className={health.checks.postgres === 'up' ? 'ok' : 'warn'}>
                PostgreSQL: <strong>{health.checks.postgres}</strong>
            </p>

            <p className={health.checks.redis === 'up' ? 'ok' : 'warn'}>
                Redis: <strong>{health.checks.redis}</strong>
            </p>
        </div>
    ) : (
        <p className="warn">
            Waiting for API
            {error ? ` (${error})` : ''}
        </p>
    )}
</section>
    </main>
  );
}

export default App;
