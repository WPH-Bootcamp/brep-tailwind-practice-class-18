import { useReducer } from 'react';
import { useAuth } from '../2-useContext';

type CounterAction =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'incrementBy'; payload: number }
  | { type: 'reset' };

const initialStock = 0;

function counterReducer(stock: number, action: CounterAction) {
  switch (action.type) {
    case 'increment':
      return stock + 1;
    case 'decrement':
      return Math.max(0, stock - 1);
    case 'incrementBy':
      return stock + action.payload;
    case 'reset':
      return initialStock;
  }
}

function CoounterReducer() {
  const [stock, dispatch] = useReducer(counterReducer, initialStock);
  const { user } = useAuth();

  return (
    <div>
      <h1>Counter Stock : {user?.name}</h1>
      <p>Stok saat ini : {stock} unit</p>

      <button type="button" onClick={() => dispatch({ type: 'increment' })}>
        Tambah 1
      </button>
      <button type="button" onClick={() => dispatch({ type: 'decrement' })}>
        Kurangi 1
      </button>
      <button
        type="button"
        onClick={() => dispatch({ type: 'incrementBy', payload: 5 })}
      >
        Tambah 5
      </button>
      <button type="button" onClick={() => dispatch({ type: 'reset' })}>
        Reset
      </button>
    </div>
  );
}

export default CoounterReducer;
