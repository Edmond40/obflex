import React, { useState, useEffect, useRef } from 'react';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    runOnJS
} from 'react-native-reanimated';

const Typewriter = ({ texts, delay = 50, fadeDelay = 2000, className, ...props }) => {
    const [currentText, setCurrentText] = useState('');
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [currentCharIndex, setCurrentCharIndex] = useState(0);

    const opacity = useSharedValue(0);
    const timeoutRef = useRef(null);

    const nextText = () => {
        setCurrentText('');
        setCurrentCharIndex(0);
        setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    };

    useEffect(() => {
        const textToType = texts[currentTextIndex];

        // Start fade in when first character starts
        if (currentCharIndex === 0) {
            opacity.value = withTiming(1, { duration: 500 });
        }

        if (currentCharIndex < textToType.length) {
            timeoutRef.current = setTimeout(() => {
                setCurrentText(prevText => prevText + textToType[currentCharIndex]);
                setCurrentCharIndex(prevIndex => prevIndex + 1);
            }, delay);
        } else {
            // Wait for fadeDelay, then fade out and go to next text
            timeoutRef.current = setTimeout(() => {
                opacity.value = withTiming(0, { duration: 500 }, (finished) => {
                    if (finished) {
                        runOnJS(nextText)();
                    }
                });
            }, fadeDelay);
        }

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [currentCharIndex, currentTextIndex, delay, fadeDelay, texts, opacity]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <Animated.Text className={className} style={[animatedStyle]} {...props}>
            {currentText}
        </Animated.Text>
    );
};

export default Typewriter;
