import { useWebSocket } from './hooks/useWebSocket';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import styles from './App.module.css';

function App() {
  const { messages, sendMessage } = useWebSocket("ws://127.0.0.1:8000/ws");

  return (
    <div className={styles.appContainer}>
      <Sidebar />
      <ChatArea messages={messages} onSendMessage={sendMessage} />
    </div>
  );
}

export default App;