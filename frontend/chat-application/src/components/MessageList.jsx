import { useEffect, useRef } from 'react';
import MessageItem from './MessageItem';
import styles from './MessageList.module.css';

function MessageList({ messages }) {
  const listRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom on new message
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className={styles.listContainer} ref={listRef}>
      {messages.length > 0 && <div className={styles.dateDivider}>Today</div>}
      
      {messages.map((msg, index) => (
        <MessageItem key={msg.id || index} msg={msg} />
      ))}
      
      {messages.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: 'auto', marginBottom: 'auto', color: 'var(--text-secondary)' }}>
          Session connected. Messages will appear here.
        </div>
      )}
    </div>
  );
}

export default MessageList;
