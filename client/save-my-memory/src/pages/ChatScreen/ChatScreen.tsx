import React from 'react'
import {  MessageContainer, MessageInput, NavigationBar } from '../../components'
import './ChatScreen.css'
export function ChatScreen() {
  return (
    <div className='chat-screen'>
      <div className="navigation-section">
        <NavigationBar/>
      </div>
        <div className="message-container">
            <MessageContainer/>
        </div>
        <div className="message-text-box-section">
            <MessageInput/>
        </div>
      
    </div>
  )
}

