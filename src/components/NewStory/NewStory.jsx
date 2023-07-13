// import React, { useState, useEffect } from 'react';
// import { View, StyleSheet, Image, Text, TouchableOpacity } from 'react-native';
// import InstaStory from 'react-native-insta-story';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import { Colors } from '../../theme/Variables';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { storyList } from '../../services/storyService';

// const NewStory = () => {
//     const [seenStories, setSeenStories] = useState(new Set());
//     const [storyData, setStoryData] = useState([])

//     const updateSeenStories = ({ story: { storyId } }) => {
//         setSeenStories((prevSet) => {
//             prevSet.add(storyId);
//             return prevSet;
//         });
//     };

//     const handleSeenStories = async (item) => {
//         // Handle actions after closing the story
//     };

//     useEffect(() => {
//         getStoryList()
//     }, [])

//     const getStoryList = async () => {
//         const accessToken = await AsyncStorage.getItem('accessToken');
//         await storyList(accessToken).then((res) => {
//             setStoryData(res.data.content)
//         }).catch((error) => {
//             console.log('home', error)
//         })
//     }

//     console.log(storyData)

//     return (
//         <View style={styles.container}>
//             <InstaStory
//                 data={storyData}
//                 duration={6}
//                 avatarSize={46}
//                 storyAvatarSize={36}
//                 avatarImageStyle={styles.avatarImage}
//                 storyImageStyle={styles.storyImage}
//                 storyContainerStyle={styles.storyContainer}
//                 storyAvatarContainerStyle={(item) => ({
//                     borderWidth: 2,
//                     borderColor: item.allStoriesSeen ? Colors.othersProgressbarColor : 'gray',
//                     borderRadius: 100,
//                     padding: 4,
//                 })}
//                 storyAvatarImageStyle={styles.storyAvatarImage}
//                 animationBarContainerStyle={styles.animationBar}
//                 loadedAnimationBarStyle={styles.loadedAnimationBar}
//                 unloadedAnimationBarStyle={styles.unloadedAnimationBar}
//                 unPressedBorderColor={Colors.othersProgressbarColor}
//                 pressedBorderColor={'gray'}
//                 onStart={(item) => console.log()}
//                 onClose={handleSeenStories}
//                 onStorySeen={updateSeenStories}
//                 renderCloseComponent={({ item, onPress }) => (
//                     <View style={{ flexDirection: 'row' }}>
//                         <TouchableOpacity onPress={onPress}>
//                             <AntDesign name="close" size={32} style={{ color: Colors.streakTextColor }} />
//                         </TouchableOpacity>
//                     </View>
//                 )}
//                 renderTextComponent={({ item }) => (
//                     <View>
//                         <Text style={styles.textComponentText}>{item}</Text>
//                     </View>
//                 )}
//             />
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//     },
//     avatarImage: {
//         height: 36,
//         width: 36,
//         borderRadius: 100,
//     },
//     storyImage: {
//         width: '100%',
//         height: 623,
//         padding: '0%',
//         borderRadius: 10,
//         marginTop: 70
//     },
//     storyContainer: {
//         height: 50,
//     },
//     storyAvatarContainer: {
//         borderWidth: 2,
//         borderRadius: 100,
//         padding: 4,
//     },
//     storyAvatarImage: {
//         width: 25,
//         height: 25,
//         borderRadius: 100,
//     },
//     textComponentText: {
//         fontWeight: 'bold',
//         color: 'white',
//         marginLeft: '10%'
//     },
// });

// export default NewStory;



import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, Text, TouchableOpacity } from 'react-native';
import InstaStory from 'react-native-insta-story';

const data = [
    {
        user_id: 1,
        user_image:
            'https://pbs.twimg.com/profile_images/1222140802475773952/61OmyINj.jpg',
        user_name: 'Ahmet Çağlar Durmuş',
        stories: [
            {
                story_id: 1,
                story_image:
                    'https://image.freepik.com/free-vector/universe-mobile-wallpaper-with-planets_79603-600.jpg',
                swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 1 swiped'),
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
            'https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHw%3D&ixlib=rb-1.2.1&w=1000&q=80',
        user_name: 'Test User',
        stories: [
            {
                story_id: 1,
                story_image:
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjORKvjcbMRGYPR3QIs3MofoWkD4wHzRd_eg&usqp=CAU',
                    // require('../../theme/assets/images/story1.png'),
                swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 1 swiped'),
            },
            {
                story_id: 2,
                story_image:
                    'https://files.oyebesmartest.com/uploads/preview/vivo-u20-mobile-wallpaper-full-hd-(1)qm6qyz9v60.jpg',
                swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 2 swiped'),
            },
        ],
    },
    {
        user_id: 3,
        user_image:
            'https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHw%3D&ixlib=rb-1.2.1&w=1000&q=80',
        user_name: 'Test User',
        stories: [
            {
                story_id: 1,
                story_image:
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjORKvjcbMRGYPR3QIs3MofoWkD4wHzRd_eg&usqp=CAU',
                swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 1 swiped'),
            },
            {
                story_id: 2,
                story_image:
                    'https://files.oyebesmartest.com/uploads/preview/vivo-u20-mobile-wallpaper-full-hd-(1)qm6qyz9v60.jpg',
                swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 2 swiped'),
            },
        ],
    },
    {
        user_id: 4,
        user_image:
            'https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHw%3D&ixlib=rb-1.2.1&w=1000&q=80',
        user_name: 'Test User',
        stories: [
            {
                story_id: 1,
                story_image:
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjORKvjcbMRGYPR3QIs3MofoWkD4wHzRd_eg&usqp=CAU',
                swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 1 swiped'),
            },
            {
                story_id: 2,
                story_image:
                    'https://files.oyebesmartest.com/uploads/preview/vivo-u20-mobile-wallpaper-full-hd-(1)qm6qyz9v60.jpg',
                swipeText: 'Custom swipe text for this story',
                onPress: () => console.log('story 2 swiped'),
            },
        ],
    },
];

const NewStory = () => {
    const [seenStories, setSeenStories] = useState(new Set());

    const updateSeenStories = ({ story: { story_id } }) => {
        setSeenStories((prevSet) => {
            prevSet.add(story_id);
            return prevSet;
        });
    };

    const handleSeenStories = async (item) => {
        console.log(item);
        const storyIds = [];
        seenStories.forEach((storyId) => {
            if (storyId) storyIds.push(storyId);
        });
        if (storyIds.length > 0) {
            await fetch('myApi', {
                method: 'POST',
                body: JSON.stringify({ storyIds }),
            });
            seenStories.clear();
        }
    };

    return (
        <View>
            <InstaStory
                data={data}
                duration={10}
                onStart={(item) => console.log(item)}
                onClose={handleSeenStories}
                onStorySeen={updateSeenStories}
                renderCloseComponent={({ item, onPress }) => (
                    <View style={{ flexDirection: 'row' }}>
                        <Button onPress={shareStory}>Share</Button>
                        <Button onPress={onPress}>X</Button>
                    </View>
                )}
                renderTextComponent={({ item, profileName }) => (
                    <View>
                        <Text>{profileName}</Text>
                        <Text>{item.customProps?.yourCustomProp}</Text>
                    </View>
                )}
                style={{ marginTop: -10 }}
            />
        </View>
    )
}

export default NewStory

const styles = StyleSheet.create({})





