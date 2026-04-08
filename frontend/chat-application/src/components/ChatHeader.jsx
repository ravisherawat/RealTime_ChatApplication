import styles from './ChatHeader.module.css';

function ChatHeader() {
  return (
    <div className={styles.header}>
      <div className={styles.chatInfo}>
        <div className={styles.avatar}>G</div>
        <div className={styles.details}>
          <span className={styles.name}>Global Server Room</span>
          <span className={styles.status}>online</span>
        </div>
      </div>
      <div className={styles.actions}>
        <span>🔍</span>
        <span>⋮</span>
      </div>
    </div>
  );
}

export default ChatHeader;
