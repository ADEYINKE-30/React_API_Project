import { Component } from 'react';

// This interface defines the component state so TypeScript can enforce the counter value as a number.
interface CounterState {
  count: number;
}

// Class component typed with no props and a CounterState state object.
class Counter extends Component<Record<string, never>, CounterState> {
  // Initial state starts at zero.
  state: CounterState = {
    count: 0,
  };

  // Using the previous state ensures the increment is always based on the latest value.
  increment = (): void => {
    this.setState((previousState) => ({ count: previousState.count + 1 }));
  };

  // The render method returns the UI for the counter.
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
