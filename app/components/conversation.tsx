'use client'

import { useConversation } from '@elevenlabs/react';
import { useCallback } from 'react';

export function Conversation() {
    const conversation = useConversation({
        onConnect: () => console.log('connected'),
        onDisconnect: () =>  console.log('disconnected'),
        onMessage: (message) => console.log('message: ', message),
        onError: (error) => console.error('error:', error),
    });

    const startConversation = useCallback(async () => {
        try {
            await navigator.mediaDevices.getUserMedia({ audio: true });

            await conversation.startSession({
                agentId: 'agent_1001kd133s3xe2c9x0rpvvvnw861',
                userId: '',
                connectionType: 'webrtc',
            });
        } catch (error) {
            console.error('failed to start conversation:', error);
        }
    }, [conversation]);

    const stopConversation = useCallback(async () => {
        await conversation.endSession();
    }, [conversation]);
    
    return (
        <div className="flex flex-col items-center gap-4">
            <div className="flex gap-2">
                <button 
                onClick={startConversation}
                disabled={conversation.status === 'connected'}
                className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300">
                    Start Conversation
                </button>
                <button
                onClick={stopConversation}
                disabled={conversation.status !== 'connected'}
                className="px-4 py-2 bg-red-500 text-white rounded disabledbg-gray-300">
                    Stop Conversation
                </button>
            </div>
            <div className="flex flex-col items-center">
                <p>Status: {conversation.status}</p>
                <p>Agent is {conversation.isSpeaking ? 'speaking' : 'listening'}</p>
            </div>
        </div>
    )
}

