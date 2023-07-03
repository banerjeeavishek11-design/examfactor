import React, { useState } from 'react';
import { View, StyleSheet,Image, Text,TouchableOpacity } from 'react-native';
import InstaStory from 'react-native-insta-story';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';

const data = [
    {
        user_id: 1,
        user_image:
            "https://skresult.net/wp-content/uploads/2023/03/CBSE-10th-Result-1.jpg",
        user_name: 'Ahmet Çağlar Durmuş',
        stories: [
            {
                story_id: 1,
                story_image:
                    "https://skresult.net/wp-content/uploads/2023/03/CBSE-10th-Result-1.jpg",
                // swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 1 swiped'),
            },
            {
                story_id: 2,
                story_image:
                    'https://image.freepik.com/free-vector/mobile-wallpaper-with-fluid-shapes_79603-601.jpg',
            },
            {
                story_id: 2,
                story_image:
                    'https://image.freepik.com/free-vector/mobile-wallpaper-with-fluid-shapes_79603-601.jpg',
            },
        ],
    },
    {
        user_id: 2,
        user_image:
            "https://skresult.net/wp-content/uploads/2023/03/CBSE-10th-Result-1.jpg",
        user_name: 'Test User',
        stories: [
            {
                story_id: 1,
                story_image:
                    'https://image.freepik.com/free-vector/mobile-wallpaper-with-fluid-shapes_79603-601.jpg',
                // swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 1 swiped'),
            },
            {
                story_id: 2,
                story_image:
                    'https://image.freepik.com/free-vector/mobile-wallpaper-with-fluid-shapes_79603-601.jpg',
                // swipeText: 'Custom swipe text for this story',
                // onPress: () => console.log('story 2 swiped'),
            },
        ],
    },
    {
        user_id: 3,
        user_image:
            "https://skresult.net/wp-content/uploads/2023/03/CBSE-10th-Result-1.jpg",
        user_name: 'bvbghgfhfgh',
        stories: [
            {
                story_id: 1,
                story_image:
                    'https://image.freepik.com/free-vector/mobile-wallpaper-with-fluid-shapes_79603-601.jpg',
                // swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 1 swiped'),
            },
            {
                story_id: 2,
                story_image:
                    'https://image.freepik.com/free-vector/mobile-wallpaper-with-fluid-shapes_79603-601.jpg',
                // swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 2 swiped'),
            },
        ],
    },
];
const NewStory = () => {
    const [seenStories, setSeenStories] = useState(new Set());
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const updateSeenStories = ({ story: { story_id } }) => {
        setSeenStories((prevSet) => {
            prevSet.add(story_id);
            return prevSet;
        });
    };

    const handleSeenStories = async (item) => {
    };

    return (
        <View style={styles.container}>
            <InstaStory
                data={data}
                duration={6}
                avatarSize={46}
                storyAvatarSize={36}
                avatarImageStyle={styles.avatarImage}
                storyImageStyle={styles.storyImage}
                storyContainerStyle={styles.storyContainer}
                storyAvatarContainerStyle={styles.storyAvatarContainer}
                storyAvatarImageStyle={styles.storyAvatarImage}
                animationBarContainerStyle={styles.animationBar}
                loadedAnimationBarStyle={styles.loadedAnimationBar}
                unloadedAnimationBarStyle={styles.unloadedAnimationBar}
                unPressedBorderColor={Colors.othersProgressbarColor}
                pressedBorderColor={'white'}
                onStart={(item) => console.log(item)}
                onClose={handleSeenStories}
                onStorySeen={updateSeenStories}
                renderCloseComponent={({ item, onPress }) => (
                    <View style={{ flexDirection: 'row', }}>
                        <TouchableOpacity onPress={onPress}>
                            <AntDesign name="close" size={32} style={{ color: Colors.crossButtonColor }} />
                        </TouchableOpacity>
                    </View>
                )}
                renderTextComponent={({ item, profileName }) => (
                    <View>
                        <Text style={styles.textComponentText}>{profileName}</Text>
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,

    },
    avatarImage: {
        height: 36,
        width: 36,
        borderRadius: 100,
    },
    storyImage: {
        width: '100%',
        height: 623,
        padding: '0%',
        borderRadius: 10,
        marginTop: 70
    },

    storyContainer: {
        height: 50,
    },
    storyAvatarContainer: {
        borderWidth: 2,
        borderColor: Colors.othersProgressbarColor,
        borderRadius: 100,
        padding: 4,
    },
    storyAvatarImage: {
        width: 25,
        height: 25,
        borderRadius: 100,
    },
    textComponentText: {
        fontWeight: 'bold',
        color: 'white',
        marginLeft: '10%'
    },
    // animationBar: {
    //     width: '50',
    //     height: '10',
    //     top: '50%',
    //     right: 0
    // },


    // animationBar: {
    //     width: 10, // Set the width to adjust the thickness of the bar
    //     height: '5%', // Set the height to fill the vertical space
    //     position: 'absolute',
    //     top: '50%',
    //     right: 10,
    //     flexDirection: 'column', // Display the bar vertically
    //     color: 'white',
    // },

    // loadedAnimationBar: {
    //     height: 10,
    //     width: 10,
    //     borderRadius: 100,
    //     // backgroundColor: 'green', 
    // },
    // unloadedAnimationBar: {
    //     height: 10,
    //     width: 10,
    //     borderRadius: 100,
    //     // backgroundColor: 'red',
       
    // },
});

export default NewStory;


















