// import { View, Image, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
// import React, { useState } from 'react'
// import { useTheme } from '../../hooks';
// import { Colors } from '../../theme/Variables';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import { useRoute, useNavigation } from '@react-navigation/native';

// const Story = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const navigation = useNavigation();
//     const route = useRoute();
//     const { story } = route.params;
//     const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
//     const currentStory = stories[currentStoryIndex];

//     const goBack = () => {
//         navigation.goBack();
//     };


//     return (
//         <View style={[Layout.container]}>
//             <View style={{ padding: '4%' }}>
//                 <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
//                     <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightSmall, { color: Colors.white }]}>Title of the story</Text>
//                     <TouchableOpacity onPress={goBack}>
//                         <AntDesign name="close" color={'gray'} size={28} />
//                     </TouchableOpacity>
//                 </View>
//                 <Image source={{ uri: story.image }} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
//             </View>
//         </View>
//     )
// }

// export default Story

// const styles = StyleSheet.create({})



import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Text, Animated } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';

const StoryScreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const route = useRoute();
    const { stories } = route.params;

    const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
    const currentStory = stories[currentStoryIndex];

    // const progress = new Animated.Value(0);

    const goBack = () => {
        navigation.goBack();
    };

    // const onNextStory = () => {
    //     if (currentStoryIndex < stories.length - 1) {
    //         setCurrentStoryIndex(currentStoryIndex + 1);
    //     } else {
    //         navigation.goBack();
    //     }
    // };

    // useEffect(() => {
    //     startProgressAnimation();
    //     return () => {
    //         progress.stopAnimation();
    //     };
    // }, [currentStoryIndex]);


    // const startProgressAnimation = () => {
    //     progress.setValue(0);
    //     Animated.timing(progress, {
    //         toValue: 1,
    //         duration: 5000,
    //         useNativeDriver: true,
    //     }).start(onNextStory);
    // };

    // const renderProgressBar = () => {
    //     const progressWidth = progress.interpolate({
    //         inputRange: [0, 1],
    //         outputRange: [0, 1],
    //     });
    //     return (
    //         <View style={{ width: '100%', height: 2, backgroundColor: 'black', marginTop: 8 }}>
    //             <Animated.View
    //                 style={{
    //                     flex: 1,
    //                     backgroundColor: 'red',
    //                     transform: [{ scaleY: progressWidth }],
    //                 }}
    //             />
    //         </View>
    //     );
    // };







    return (
        <View style={[Layout.container]}>
            <View style={{ padding: '4%' }}>
                <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightSmall, { color: Colors.white }]}>Title of the story</Text>
                    <TouchableOpacity onPress={goBack}>
                        <AntDesign name="close" color={'gray'} size={28} />
                    </TouchableOpacity>
                </View>
                {/* {renderProgressBar()} */}
                <View style={{ width: '100%', height: 'auto', borderRadius: 15, backgroundColor: 'lightblue',marginTop:'3%' }}>
                    <Image source={{ uri: currentStory.image }} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
                </View>

            </View>
        </View>
    )


};

export default StoryScreen;
