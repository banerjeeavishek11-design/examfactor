import React from 'react';
import { StyleSheet, View, Dimensions, Text } from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedGestureHandler,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { useSpring, animated } from 'react-spring';

const { height } = Dimensions.get('window');
const SNAP_POINT_1 = 0;
const SNAP_POINT_2 = height * 0.2;
const SNAP_POINT_3 = height - 100;

const Bottomsheet = ({ isOpen, onClose }) => {
    const translationY = useSharedValue(0);

    const gestureHandler = useAnimatedGestureHandler({
        onStart: (_, ctx) => {
            ctx.startY = translationY.value;
        },
        onActive: (event, ctx) => {
            translationY.value = ctx.startY + event.translationY;
        },
        onEnd: (event) => {
            if (event.translationY > 0) {
                if (event.velocityY > 1000) {
                    translationY.value = withSpring(SNAP_POINT_3);
                } else if (translationY.value < SNAP_POINT_2) {
                    translationY.value = withSpring(SNAP_POINT_1);
                } else {
                    translationY.value = withSpring(SNAP_POINT_2);
                }
            } else {
                if (event.velocityY < -1000) {
                    translationY.value = withSpring(SNAP_POINT_1);
                } else if (translationY.value < SNAP_POINT_2) {
                    translationY.value = withSpring(SNAP_POINT_1);
                } else {
                    translationY.value = withSpring(SNAP_POINT_2);
                }
            }
        },
    });

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translationY.value }],
        };
    });
    return (
        <View style={styles.container}>
            <PanGestureHandler onGestureEvent={gestureHandler}>
                <Animated.View style={[styles.sheet, animatedStyle]}>
                    <Text>Data</Text>
                </Animated.View>
            </PanGestureHandler>
        </View>
    );
};
export default Bottomsheet;


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    sheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        // height: '100%',
        height: height - SNAP_POINT_1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -3,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4.65,
        elevation: 6,
    },
});
