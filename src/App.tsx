import Greeting from './components/Greeting';
import Counter from './components/Counter';

function App() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>React API Assignment</h1>
      <Greeting name="TypeScript" />
      <Counter />
    </main>
  );
}

export default App;
