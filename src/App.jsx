import { useState } from 'react';

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchJoke = async () => {
    setLoading(true);
    setError('');
    setJoke(null);

    try {
      const res = await fetch(
        'https://official-joke-api.appspot.com/random_joke',
      );

      if (!res.ok) throw new Error('API Error');

      const data = await res.json();

      setJoke({
        setup: data.setup,
        punchline: data.punchline,
      });
    } catch (err) {
      console.log(err);
      setError('Could not fetch a joke. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-8 text-center w-100">
        <h1 className="text-xl font-semibold mb-2">Random Joke</h1>

        <p className="text-sm text-gray-500 mb-4">
          Click the button to fetch a fresh one.
        </p>

        <button
          onClick={fetchJoke}
          disabled={loading}
          className={`px-4 py-2 rounded text-white ${
            loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Fetching...' : 'Fetch joke'}
        </button>

        <div className="mt-4 text-sm">
          {!loading && !joke && !error && <p>No joke yet.</p>}

          {joke && (
            <>
              <p>{joke.setup}</p>
              <p className="font-semibold mt-2">{joke.punchline}</p>
            </>
          )}

          {error && (
            <>
              <p className="text-red-500">Could not fetch a joke. Try again.</p>
              <button
                onClick={fetchJoke}
                className="text-blue-500 underline mt-1"
              >
                Try again
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
