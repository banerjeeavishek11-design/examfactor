import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';

const Progress = () => {
    const { Layout, Images, Fonts } = useTheme();
    const steps = [
        { id: 1, label: 'Step 1' },
        { id: 2, label: 'Step 2' },
        { id: 3, label: 'Step 3' },
        { id: 4, label: 'Step 4' },
        { id: 5, label: 'Step 5' },
        // Add more steps if needed
    ];

    const [selectedStep, setSelectedStep] = useState(steps[0]);
    const progressRefs = useRef(steps.map(() => new Animated.Value(0))).current;

    const start = (stepIndex) => {
        Animated.timing(progressRefs[stepIndex], {
            toValue: 100,
            duration: 3000,
            useNativeDriver: false,
        }).start();
    };

    const onPressNext = () => {
        const currentStepIndex = steps.findIndex((step) => step.id === selectedStep.id);
        if (currentStepIndex < steps.length - 1) {
            const nextStep = steps[currentStepIndex + 1];
            setSelectedStep(nextStep);
            start(currentStepIndex);
        }
    };

    return (
        <View style={{ flex: 1 }}>
            <View style={{ width: '100%', alignItems: 'center', padding: 50 }}>
                {steps.map((step, index) => (
                    <React.Fragment >
                        <View
                            style={{
                                width: 30,
                                height: 30,
                                borderRadius: 15,
                                backgroundColor: selectedStep.id > step.id ? '#3DD598' : '1px solid rgba(255, 255, 255, 0.2)',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <AntDesign name="check" color={'white'} size={20} />
                        </View>
                        {index !== steps.length - 1 && (
                            <View
                                style={{
                                    width: 2,
                                    height: 100,
                                    backgroundColor: '#f2f2f2',
                                }}
                            ></View>
                        )}
                    </React.Fragment>

                ))
                }
            </View >
            <View
                style={{
                    width: '100%',
                    alignItems: 'center',
                    padding: 50,
                    position: 'absolute',
                    top: 0,
                }}
            >
                {progressRefs.map((progress, index) => (
                    <Animated.View
                        key={index}
                        style={{
                            width: 2,
                            height: progress,
                            marginTop: 30,
                            backgroundColor: '#3DD598',
                        }}
                    ></Animated.View>
                ))}
            </View>
            <TouchableOpacity
                style={{
                    marginTop: 5,
                    height: 50,
                    width: 200,
                    backgroundColor: 'orange',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                    alignSelf: 'center',
                }}
                onPress={onPressNext}
            >
                <Text>Next Step</Text>
            </TouchableOpacity>
        </View >
    );
};

export default Progress;








