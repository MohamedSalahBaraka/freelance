import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import barakocta from '../../Styles/barakocta';

// A custom component that renders a message bubble
const MessageBubble = ({ message, isSent }) => {
    // Determine the style of the bubble based on whether it is sent or received
    const bubbleStyle = isSent
        ? styles.sentBubble
        : styles.receivedBubble;
    const textStyle = isSent
        ? styles.sentText
        : styles.receivedText;

    return (
        <View style={bubbleStyle}>
            <Text style={textStyle}>{message}</Text>
        </View>
    );
};

// A custom component that renders a list of messages
const MessageList = ({ messages }) => {
    return (
        <View style={styles.messageList} >
            {messages?.map((message, index) => (
                // Render a message bubble for each message in the array
                <MessageBubble
                    key={index}
                    message={message?.content}
                    isSent={!message?.isfrom}
                />
            ))}
            <View style={{ height: 100 }}></View>
        </View>
    );
};

// The main component that renders the chat screen
const ChatScreen = ({ message }) => {
    return (
        <View style={styles.container}>
            <MessageList messages={message} />
        </View>
    );
};

// Some styles for the components
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    messageList: {
        flex: 1,
    },
    sentBubble: {
        backgroundColor: '#4FC3F7',
        borderRadius: 20,
        padding: 10,
        marginVertical: 5,
        alignSelf: 'flex-end',
        maxWidth: '80%',
    },
    receivedBubble: {
        backgroundColor: '#E1F5FE',
        borderRadius: 20,
        padding: 10,
        marginVertical: 5,
        alignSelf: 'flex-start',
        maxWidth: '80%',
    },
    sentText: {
        color: '#FFFFFF',
        fontSize: 16,
    },
    receivedText: {
        color: '#000000',
        fontSize: 16,
    },
});

export default ChatScreen;
