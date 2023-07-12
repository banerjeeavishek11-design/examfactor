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
import { View, StyleSheet, Image, Text, TouchableOpacity, Button } from 'react-native';
import InstaStory from 'react-native-insta-story';
import { Colors } from '../../theme/Variables';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { storyList } from '../../services/storyService';

const NewStory = () => {
    const [seenStories, setSeenStories] = useState(new Set());
    const [storiesData, setStoriesData] = useState([]);

    useEffect(() => {
        getStoryList()
    }, [])

    const getStoryList = async () => {
        const accessToken = await AsyncStorage.getItem('accessToken');
        await storyList(accessToken).then((res) => {
            setStoriesData(res.data.content)
        }).catch((error) => {
            console.log('fromstory', error)
        })
    }
    // console.log('storydata',storiesData)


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
            <Text>NewStory</Text>
            <InstaStory
                data={storiesData}
                duration={10}
                onStart={(item) => console.log(item)}
                onClose={handleSeenStories}
                onStorySeen={updateSeenStories}
                renderCloseComponent={({ item, onPress, }) => (
                    <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity onPress={onPress}>
                            <Text>x</Text>
                        </TouchableOpacity>
                    </View>
                )}
                renderTextComponent={({item}) => (
                    <View>
                        <Text>{profilename}</Text>
                        <Text>{item.customProps?.yourCustomProp}</Text>
                    </View>
                )}
                style={{ marginTop: -15, marginLeft: -10 }}
            />
        </View>
    )
}

export default NewStory

const styles = StyleSheet.create({})