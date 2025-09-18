import './App.css';
import Counter from './Counter';
import Message from './Message';
import Users from './Users';

function App() {
  return (
    <>
      <h1>React | Practice Task</h1>

      {/* Counter Section */}
      <section className="component">
        <Counter></Counter>
      </section>

      {/* Message Section */}
      <section className="component">
        <Message></Message>
      </section>

      {/* Users Section */}
      <section className="component">
          <Users></Users>
      </section>
    </>
  );
}

export default App;
