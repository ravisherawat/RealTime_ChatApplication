import { useState } from 'react';
import styles from './MessageInput.module.css';

function MessageInput({ onSendMessage }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim()) {
      onSendMessage(text);
      setText("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className={styles.inputContainer}>
      <div className={styles.icon}>😀</div>
      <div className={styles.icon}>📎</div>
      
      <div className={styles.inputWrapper}>
        <input 
          type="text" 
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message"
          className={styles.input}
        />
      </div>
      
      {text.trim() ? (
        <div className={styles.icon} onClick={handleSend} style={{ color: "var(--accent-color)" }}>
          ➤
        </div>
      ) : (
        <div className={styles.icon}>🎤</div>
      )}
    </div>
  );
}

export default MessageInput;
