import React from 'react';

// This interface defines the exact shape of the props the component expects.
interface GreetingProps {
  name: string;
}

// A simple typed functional component that receives a string prop and renders a greeting.
function Greeting({ name }: GreetingProps) {
  return <div>Hello, {name}!</div>;
}

export default Greeting;
