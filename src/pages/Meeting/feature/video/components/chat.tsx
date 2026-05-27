import { useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Tooltip, Badge, Drawer, message, Input } from 'antd';
import { Button, Icon, Box } from 'atoms';
import { ChatPrivilege } from '@zoom/videosdk';
import ZoomContext from '../../../context/zoom-context';
import ChatContext from '../../../context/chat-context';
import { SendOutlined } from '@ant-design/icons';
import ChatMessageItem from '../../chat/component/chat-message-item';

const { TextArea } = Input;

interface ChatButtonProps {
  className?: string;
  chatOpened?: (value: boolean) => void;
}
const ChatButton = (props: ChatButtonProps) => {
  const zmClient = useContext(ZoomContext);
  const chatClient = useContext(ChatContext);
  const [chatPrivilege, setChatPrivilege] = useState<ChatPrivilege>(ChatPrivilege.All);
  const [currentUserId, setCurrentUserId] = useState<number>(0);
  const [messages, setMessages] = useState<any[]>([]);
  const [messageCount, setMessageCount] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [text, setText] = useState('');
  const messageContainerRef = useRef<HTMLDivElement>(null);
  const { chatOpened } = props;

  const onChatMessage = useCallback((payload: any) => {
    const normalizedPayload = {
      ...payload,
      receiver: payload.receiver || { name: 'Everyone', userId: 0 }
    };
    setMessages((lastMessages: any) => [...lastMessages, normalizedPayload]);
    if (payload?.sender?.userId !== zmClient.getSessionInfo().userId) {
      setMessageCount((last) => last + 1);
    }
  }, [zmClient]);
  useEffect(() => {
    zmClient.on('chat-on-message', onChatMessage);
    return () => {
      zmClient.off('chat-on-message', onChatMessage);
    };
  }, [zmClient, onChatMessage]);
  // Scroll to bottom when messages change
  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
    }
  }, [messages]);
  const sendMessage = async () => {
    if (text && String(text).trim()) {
      if (!chatClient) {
        message.error('Chat is not available. Please try again.');
        console.error('ChatClient is null - chat not initialized');
        return;
      }
      try {
        await chatClient.sendToAll(text.trim());
        setText('');
      } catch (error: any) {
        console.error('Failed to send chat message:', error);
        message.error(error?.reason || 'Failed to send message. Please try again.');
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };
  const onPrivilegeChange = useCallback((payload: any) => {
    setChatPrivilege(payload.chatPrivilege);
  }, []);

  useEffect(() => {
    zmClient.on('chat-privilege-change', onPrivilegeChange);
    return () => {
      zmClient.off('chat-privilege-change', onPrivilegeChange);
    };
  }, [zmClient, onPrivilegeChange]);

  useEffect(() => {
    const sessionInfo = zmClient.getSessionInfo();
    if (sessionInfo?.userId) {
      setCurrentUserId(sessionInfo.userId);
    }
    if (chatClient) {
      setChatPrivilege(chatClient.getPrivilege());
    }
  }, [zmClient, chatClient]);
  const showModal = () => {
    setIsModalOpen(true);
    chatOpened && chatOpened(true);
    setMessageCount(0);
  };
  const hideModal = () => {
    setIsModalOpen(false);
    chatOpened && chatOpened(false);
  };
  return (
    <div>
      <Tooltip title={`${isModalOpen ? 'Close Chat' : 'Open Chat'}`} color="#ffffff55">
        {messageCount > 0 ? (
          <Badge count={messageCount} overflowCount={99} offset={[-13, 5]}>
            <Button
              mx="8px"
              display="flex"
              borderRadius="50%"
              height="50px !important"
              width="50px !important"
              justifyContent="center"
              alignItems="center"
              cursor="pointer"
              variant={`${isModalOpen ? 'danger' : 'dark'}`}
              onClick={showModal}
            >
              <Icon name="chat" width="24px" height="24px" />
            </Button>
          </Badge>
        ) : (
          <Button
            mx="8px"
            display="flex"
            borderRadius="50%"
            height="50px !important"
            width="50px !important"
            justifyContent="center"
            alignItems="center"
            cursor="pointer"
            variant={`${isModalOpen ? 'danger' : 'dark'}`}
            onClick={showModal}
          >
            <Icon name="chat" width="24px" height="24px" />
          </Button>
        )}
      </Tooltip>
      <Drawer
        title="Chat"
        placement="right"
        closable={true}
        onClose={hideModal}
        open={isModalOpen}
        key="right"
      >
        <Box display="flex" height="100%" overflow="hidden" flexDirection="column">
          <Box
            flexGrow="1"
            overflow="auto"
            display="flex"
            flexDirection="column-reverse"
            ref={messageContainerRef}
          >
            <Box>
              {messages?.map((message: any, idx: number) => (
                <ChatMessageItem
                  record={message}
                  currentUserId={currentUserId}
                  setChatUser={() => {}}
                  key={idx}
                  resendFile={() => {}}
                  downloadFile={() => {}}
                />
              ))}
            </Box>
          </Box>
          {chatPrivilege === ChatPrivilege.NoOne ? (
            <Box p="16px" textAlign="center" color="gray">
              Chat has been disabled by the host
            </Box>
          ) : (
            <Box display="flex" p="8px" borderTop="1px solid #f0f0f0">
              <TextArea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type a message..."
                autoSize={{ minRows: 1, maxRows: 4 }}
                style={{ flex: 1, marginRight: 8 }}
              />
              <Button
                variant="primary"
                fontFamily="semibold"
                px="15px"
                py="10px"
                type="submit"
                disabled={text.trim() === '' || !chatClient}
                onClick={sendMessage}
              >
                <SendOutlined />
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </div>
  );
};
export default ChatButton; 