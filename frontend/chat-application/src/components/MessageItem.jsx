import styles from './MessageItem.module.css';

function MessageItem({ msg }) {
  const isSent = msg.sender === 'me';

  return (
    <div className={`${styles.messageWrapper} ${isSent ? styles.sent : styles.received}`}>
      <div className={styles.bubble}>
        <span className={styles.text}>{msg.text}</span>
        <div className={styles.meta}>
          <span className={styles.time}>{msg.timestamp}</span>
          {isSent && <span className={styles.ticks}>✓✓</span>}
        </div>
      </div>
    </div>
  );
}

export default MessageItem;
