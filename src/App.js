//import logo from './logo.svg';
import FaqItem from './FaqItem';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>Frequently Asked Questions</h1>
      <FaqItem 
        question="What is React?" 
        answer="React is a JavaScript library for building user interfaces, particularly single-page applications." 
      />
      <FaqItem 
        question="What is a hook?" 
        answer="Hooks are functions that let you 'hook into' React state and lifecycle features from function components." 
      />
      <FaqItem 
        question="Why use state?" 
        answer="State allows a component to 'remember' things. It's how React components handle data that changes over time." 
      />
    </div>
  );
}

export default App;
