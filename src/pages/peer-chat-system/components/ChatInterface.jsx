import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatInterface = ({ chatRoom, messages, currentUser, onSendMessage, onBackToRooms }) => {
  const [messageText, setMessageText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const emojis = ['👍', '❤️', '😂', '😮', '😢', '😡', '🎉', '💪', '🔥', '✨'];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (messageText?.trim()) {
      onSendMessage(messageText);
      setMessageText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileUpload = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      // Mock file message
      onSendMessage(`📄 ${file?.name}`, 'file');
    }
  };

  const handleEmojiClick = (emoji) => {
    setMessageText(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const renderMessage = (message) => {
    const isOwnMessage = message?.sender?.id === currentUser?.id;
    
    return (
      <div key={message?.id} className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4`}>
        <div className={`max-w-xs lg:max-w-md ${isOwnMessage ? 'order-2' : 'order-1'}`}>
          {!isOwnMessage && (
            <div className="flex items-center space-x-2 mb-1">
              <img
                src={message?.sender?.avatar || '/api/placeholder/32/32'}
                alt={message?.sender?.name}
                className="w-6 h-6 rounded-full object-cover"
                onError={(e) => {
                  e.target.src = '/api/placeholder/32/32';
                }}
              />
              <span className="text-xs font-medium text-muted-foreground">
                {message?.sender?.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatTimestamp(message?.timestamp)}
              </span>
            </div>
          )}
          
          <div className={`relative ${isOwnMessage ? 'bg-primary text-white' : 'bg-muted text-foreground'} rounded-lg p-3`}>
            {message?.type === 'file' ? (
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} />
                <span className="text-sm">{message?.fileName || message?.text}</span>
                <Button size="sm" variant="ghost" iconName="Download" />
              </div>
            ) : (
              <p className="text-sm font-body">{message?.text}</p>
            )}
            
            {message?.reactions && Object?.keys(message?.reactions)?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {Object?.entries(message?.reactions)?.map(([emoji, count]) => (
                  <span 
                    key={emoji}
                    className="px-2 py-1 bg-white/20 rounded-full text-xs flex items-center space-x-1"
                  >
                    <span>{emoji}</span>
                    <span>{count}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {isOwnMessage && (
            <div className="text-right mt-1">
              <span className="text-xs text-muted-foreground">
                {formatTimestamp(message?.timestamp)}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="h-[600px] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Button 
            variant="ghost" 
            size="sm" 
            iconName="ArrowLeft" 
            onClick={onBackToRooms}
            className="lg:hidden"
          />
          <div className="flex-1">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              {chatRoom?.name}
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              {chatRoom?.participantCount} members • {chatRoom?.isActive ? 'Active' : 'Inactive'}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Phone" />
            <Button variant="ghost" size="sm" iconName="Video" />
            <Button variant="ghost" size="sm" iconName="Settings" />
          </div>
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-background/50">
        <div className="space-y-4">
          {messages?.map(renderMessage)}
          <div ref={messagesEndRef} />
        </div>
      </div>
      {/* Message Input */}
      <div className="p-4 border-t border-border">
        <div className="flex items-end space-x-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
            accept=".pdf,.doc,.docx,.jpg,.png,.gif"
          />
          
          <Button 
            variant="ghost" 
            size="sm" 
            iconName="Paperclip"
            onClick={() => fileInputRef?.current?.click()}
          />
          
          <div className="flex-1 relative">
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e?.target?.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows={1}
              className="w-full px-4 py-3 bg-card border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-body"
              style={{ minHeight: '44px', maxHeight: '120px' }}
            />
            
            {/* Emoji Picker Button */}
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
            >
              <span className="text-lg">😊</span>
            </button>
            
            {/* Emoji Picker */}
            {showEmojiPicker && (
              <div className="absolute bottom-full right-0 mb-2 bg-card border border-border rounded-lg p-3 shadow-elevation-2 z-50">
                <div className="grid grid-cols-5 gap-2">
                  {emojis?.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => handleEmojiClick(emoji)}
                      className="text-lg hover:bg-muted rounded p-1 transition-smooth"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <Button 
            onClick={handleSendMessage}
            disabled={!messageText?.trim()}
            iconName="Send"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;