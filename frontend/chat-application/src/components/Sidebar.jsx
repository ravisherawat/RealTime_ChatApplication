import styles from './Sidebar.module.css';

const mockChats = [
  { id: 1, name: 'Global Server Room', preview: 'Online chat running', time: '12:00', active: true },
  { id: 2, name: 'Alice Smith', preview: 'Hey there!', time: '11:45', active: false },
  { id: 3, name: 'Bob Jones', preview: 'See you tomorrow.', time: '10:30', active: false }
];

function Sidebar() {
  return (
    <div className={styles.sidebar}>
      {/* Sidebar Header */}
      <div className={styles.header}>
        <div className={styles.profileAvatar}>Me</div>
        <div className={styles.headerIcons}>
          <span>💬</span>
          <span>⋮</span>
        </div>
      </div>

      {/* Search Input */}
      <div className={styles.searchContainer}>
        <div className={styles.searchBox}>
          <span style={{ color: "var(--text-secondary)" }}>🔍</span>
          <input 
            type="text" 
            placeholder="Search or start new chat" 
            className={styles.searchInput}
          />
        </div>
      </div>

      {/* Chat List */}
      <div className={styles.chatList}>
        {mockChats.map(chat => (
          <div key={chat.id} className={`${styles.chatItem} ${chat.active ? styles.active : ''}`}>
            <div className={styles.avatar}>{chat.name.charAt(0)}</div>
            <div className={styles.chatInfo}>
              <div className={styles.chatHeader}>
                <span className={styles.chatName}>{chat.name}</span>
                <span className={styles.chatTime}>{chat.time}</span>
              </div>
              <div className={styles.chatPreview}>{chat.preview}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
