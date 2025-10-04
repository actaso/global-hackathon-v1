import React from 'react'
import {  MessageContainer, MessageInput } from '../../components'
import './ChatScreen.css'
export function ChatScreen() {
  return (
    <div className='chat-screen'>
        <div className="message-container">
            {/* <MessageBox/> */}
            <MessageContainer/>
        </div>
        <div className="message-text-box-section">
            <MessageInput/>
        </div>
      
    </div>
  )
}

