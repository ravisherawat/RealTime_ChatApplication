import { useWebSocket } from './hooks/useWebSocket';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import styles from './App.module.css';

function App() {
  const wsUrl = import.meta.env.VITE_WS_URL || "ws://127.0.0.1:8000/ws";
  const { messages, sendMessage } = useWebSocket(wsUrl);

  return (
    <div className={styles.appContainer}>
      <Sidebar />
      <ChatArea messages={messages} onSendMessage={sendMessage} />
    </div>
  );
}

export default App;