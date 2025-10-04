import React from 'react'
import { MessageBox, MessageInput } from '../../components'
import './ChatScreen.css'
export function ChatScreen() {
  return (
    <div>
        <div className="message-container">
            <MessageBox/>
        </div>
        <div className="message-text-box-section">
            <MessageInput/>
        </div>
      
    </div>
  )
}

