import { useState } from 'react';
import './Message.css';

export default function Message() {
  const [show, setShow] = useState(true);

  const handleShowClick = () => {
    setShow(true);
  };

  const handleHideClick = () => {
    setShow(false);
  };

  return (
    <>
      <h2 style={{ textDecoration: 'underline', textUnderlineOffset: '8px' }}>
        Task - 02: Message
      </h2>
      <div>
        <div className="messageDisplay">
          {show === true && <h3 className="messageName">Hello, React Learners !</h3>}
        </div>
        <div className="messageActionBtn">
          <button onClick={handleHideClick} disabled={show === false}>Hide</button>
          <button onClick={handleShowClick} disabled={show === true}>Show</button>
        </div>
      </div>
    </>
  );
}
