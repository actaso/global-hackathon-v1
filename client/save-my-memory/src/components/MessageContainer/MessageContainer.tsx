import { MessageBox } from '../MessageBox/MessageBox'
import "./MessageContainer.css"
import { useChatStore } from '../../store';
export  function MessageContainer() {
    const messages = useChatStore((state) => state.messages);
    
  return (
    <>
    <div className="message-container">
        {/* <MessageBox message='Hello Granpa , its happy to hear you memories !' isUser={true}/>
        <MessageBox message='Hello Granpa , its happy to hear you memories !'/> */}
        {messages.map((msg) => (
        <MessageBox 
          key={msg.userId}
          message={msg.message}
          isUser={msg.isUser}
        />
      ))}
    </div>
    </>
  )
}
