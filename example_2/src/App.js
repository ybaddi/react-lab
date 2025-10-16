import logo from './logo.svg';
import './App.css';
import Counter from './components/counter/Counter';
import Switcher from './components/switcher/Switcher';
import Effect from './components/Effect/Effect';

function App() {
  return (
    <div className="App">
      <Counter/>
      <Switcher/>
      <Effect/>
    </div>
  );
}

export default App;
