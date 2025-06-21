'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  MagnifyingGlassIcon,
  PaperClipIcon,
  PaperAirplaneIcon,
  EllipsisHorizontalIcon,
  PhoneIcon,
  VideoCameraIcon,
  SpeakerWaveIcon,
  MegaphoneIcon,
} from '@heroicons/react/24/outline';

interface Message {
  id: number;
  content: string;
  timestamp: string;
  sender: 'me' | 'other' | 'admin';
  senderName?: string;
  senderAvatar?: string;
  isAnnouncement?: boolean;
}

interface Contact {
  id: number;
  name: string;
  avatar: string;
  status: 'online' | 'offline';
  lastMessage: string;
  timestamp: string;
  unread?: number;
}

export default function MessageClient() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [message, setMessage] = useState('');

  // Admin broadcast messages
  const adminBroadcasts: Message[] = [
    {
      id: 999,
      content: 'Important: Career Fair registration is now open! Register before July 30th to secure your spot.',
      timestamp: '1h ago',
      sender: 'admin',
      senderName: 'CDC Admin',
      senderAvatar: 'https://ui-avatars.com/api/?name=CDC+Admin&background=6d28d9&color=fff',
      isAnnouncement: true,
    },
    {
      id: 998,
      content: 'New job postings available in the Software Development category. Check them out!',
      timestamp: '3h ago',
      sender: 'admin',
      senderName: 'CDC Admin',
      senderAvatar: 'https://ui-avatars.com/api/?name=CDC+Admin&background=6d28d9&color=fff',
      isAnnouncement: true,
    },
  ];

  const contacts: Contact[] = [
    {
      id: 1,
      name: 'Sarah Wilson',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=818cf8&color=fff',
      status: 'online',
      lastMessage: `I'll send you the files shortly`,
      timestamp: '2m ago',
      unread: 2,
    },
    {
      id: 2,
      name: 'Alex Thompson',
      avatar: 'https://ui-avatars.com/api/?name=Alex+Thompson&background=818cf8&color=fff',
      status: 'offline',
      lastMessage: 'The meeting is scheduled for tomorrow',
      timestamp: '1h ago',
    },
    {
      id: 3,
      name: 'Jessica Parker',
      avatar: 'https://ui-avatars.com/api/?name=Jessica+Parker&background=818cf8&color=fff',
      status: 'online',
      lastMessage: 'Thanks for your help!',
      timestamp: '3h ago',
    },
  ];

  const messages: Message[] = [
    {
      id: 1,
      content: 'Hi Sarah, how are you?',
      timestamp: '10:00 AM',
      sender: 'me',
    },
    {
      id: 2,
      content: `Hey! I'm doing great, thanks for asking. How about you?`,
      timestamp: '10:02 AM',
      sender: 'other',
      senderName: 'Sarah Wilson',
      senderAvatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=818cf8&color=fff',
    },
    {
      id: 3,
      content: `I'm good too! I wanted to discuss the new project details with you.`,
      timestamp: '10:03 AM',
      sender: 'me',
    },
    {
      id: 4,
      content: `Sure! I'll send you the files shortly`,
      timestamp: '10:05 AM',
      sender: 'other',
      senderName: 'Sarah Wilson',
      senderAvatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=818cf8&color=fff',
    },
  ];

  return (
    <div className="flex h-[calc(100vh-8rem)]">
      {/* Contacts Sidebar */}
      <div className="w-80 bg-gray-900/50 rounded-xl mr-6 flex flex-col">
        <div className="p-4 border-b border-gray-800">
          <h2 className="text-lg font-medium text-white mb-4">Messages</h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full bg-gray-800 text-gray-300 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
            />
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Admin Broadcasts Section */}
        <div className="p-4 border-b border-gray-800">
          <button
            onClick={() => setSelectedContact(null)}
            className="w-full flex items-center gap-3 p-3 rounded-lg bg-purple-900/30 hover:bg-purple-900/50 transition-colors"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-purple-700 flex items-center justify-center">
                <MegaphoneIcon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white">Announcements</p>
              <p className="text-xs text-purple-300">View all broadcasts</p>
            </div>
            {adminBroadcasts.length > 0 && (
              <div className="min-w-[1.25rem] h-5 flex items-center justify-center rounded-full bg-purple-600 text-white text-xs">
                {adminBroadcasts.length}
              </div>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              className={`w-full p-4 flex items-start gap-3 hover:bg-gray-800/50 transition-colors ${
                selectedContact?.id === contact.id ? 'bg-gray-800/50' : ''
              }`}
            >
              <div className="relative">
                <Image src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full" width={40} height={40} />
                <div
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-900 ${
                    contact.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
                  }`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white truncate">{contact.name}</p>
                  <p className="text-xs text-gray-400">{contact.timestamp}</p>
                </div>
                <p className="text-sm text-gray-400 truncate">{contact.lastMessage}</p>
              </div>
              {contact.unread && (
                <div className="min-w-[1.25rem] h-5 flex items-center justify-center rounded-full bg-purple-600 text-white text-xs">
                  {contact.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-gray-900/50 rounded-xl flex flex-col">
        {selectedContact ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Image
                    src={selectedContact.avatar}
                    alt={selectedContact.name}
                    className="w-10 h-10 rounded-full"
                    width={40}
                    height={40}
                  />
                  <div
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-900 ${
                      selectedContact.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
                    }`}
                  />
                </div>
                <div>
                  <h3 className="text-white font-medium">{selectedContact.name}</h3>
                  <p className="text-sm text-gray-400">
                    {selectedContact.status === 'online' ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="text-gray-400 hover:text-white">
                  <PhoneIcon className="w-5 h-5" />
                </button>
                <button className="text-gray-400 hover:text-white">
                  <VideoCameraIcon className="w-5 h-5" />
                </button>
                <button className="text-gray-400 hover:text-white">
                  <EllipsisHorizontalIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.sender === 'me' ? 'flex-row-reverse' : ''}`}
                >
                  {msg.sender === 'other' && msg.senderAvatar && msg.senderName && (
                    <Image
                      src={msg.senderAvatar}
                      alt={msg.senderName}
                      className="w-8 h-8 rounded-full"
                      width={32}
                      height={32}
                    />
                  )}
                  <div
                    className={`max-w-[70%] ${
                      msg.sender === 'me'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-300'
                    } rounded-2xl px-4 py-2`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p className="text-xs mt-1 opacity-70">{msg.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-800">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // Handle message send
                  setMessage('');
                }}
                className="flex items-center gap-4"
              >
                <button
                  type="button"
                  className="text-gray-400 hover:text-white"
                >
                  <PaperClipIcon className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-800 text-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                />
                <button
                  type="submit"
                  className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700"
                >
                  <PaperAirplaneIcon className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <>
            {/* Announcements Header */}
            <div className="p-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-700 flex items-center justify-center">
                  <MegaphoneIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-medium">CDC Announcements</h3>
                  <p className="text-sm text-gray-400">Important updates and news</p>
                </div>
              </div>
            </div>

            {/* Announcements Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {adminBroadcasts.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-700 flex items-center justify-center">
                    <SpeakerWaveIcon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-purple-900/30 text-white rounded-2xl px-4 py-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-purple-300">{msg.senderName}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-400">{msg.timestamp}</span>
                      </div>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}