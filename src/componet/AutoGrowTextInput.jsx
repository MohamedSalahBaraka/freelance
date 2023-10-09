import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

const MAX_HEIGHT = 100; // adjust this value as needed
const LINE_HEIGHT = 20; // adjust this value as needed

const AutoGrowTextInput = ({ text, setText }) => {
    const [height, setHeight] = useState(LINE_HEIGHT);

    const handleTextChange = (text) => {
        setText(text);
    };

    const handleContentSizeChange = (event) => {
        const newHeight = event.nativeEvent.contentSize.height;
        if (newHeight <= MAX_HEIGHT) {
            setHeight(newHeight);
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.input, { height }]}
                value={text}
                onChangeText={handleTextChange}
                onContentSizeChange={handleContentSizeChange}
                multiline
                placeholder="اكتب شيئاً..."
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        width: '80%',
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        padding: 10,
        fontSize: 16,
        lineHeight: LINE_HEIGHT,
    },
});

export default AutoGrowTextInput;
