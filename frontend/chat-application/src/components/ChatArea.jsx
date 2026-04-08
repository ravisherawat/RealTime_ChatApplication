import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import styles from './ChatArea.module.css';

function ChatArea({ messages, onSendMessage }) {
  return (
    <div className={styles.chatArea}>
      <div className={styles.chatBackground}></div>
      <div className={styles.content}>
        <ChatHeader />
        <MessageList messages={messages} />
        <MessageInput onSendMessage={onSendMessage} />
      </div>
    </div>
  );
}

export default ChatArea;
