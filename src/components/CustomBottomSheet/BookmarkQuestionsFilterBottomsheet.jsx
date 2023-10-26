// import React, { useState } from 'react';
// import { View, Button, Modal, StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import { ScrollView } from 'react-native-gesture-handler';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const BookmarkQuestionsFilterBottomsheet = (props) => {
//     const { setBookmarkQuestionsFilterBottomsheetVisible, bookmarkQuestionsFilterBottomsheetVisible } = props;
//     const { Layout, Images, Fonts } = useTheme();
//     const [isChecked, setIsChecked] = useState(false);

//     const handleSlideDown = () => {
//         setBookmarkQuestionsFilterBottomsheetVisible(false)
//     };
//     const handleToggle = () => {
//         setIsChecked(!isChecked);
//     };
//     return (
//         <View style={styles.container}>
//             <Modal
//                 visible={bookmarkQuestionsFilterBottomsheetVisible}
//                 animationType="slide"
//                 transparent={true}
//             >
//                 <View style={styles.modalContainer}>
//                     <View style={[styles.bottomSheetContent, Layout.paddingForCard, { backgroundColor: Colors.bottomTabBackgroundColor, paddingBottom: '10%' }]}>
//                         <TouchableOpacity onPress={handleSlideDown} style={{ position: 'absolute', top: '-35', left: "98%" }}>
//                             <AntDesign name="close" size={24} color="white" />
//                         </TouchableOpacity>
//                         <View style={styles.center}>
//                             <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
//                                 <AntDesign name="minus" size={24} color="#2F2B3A" />
//                             </TouchableOpacity>
//                         </View>
//                         <View style={{ marginTop: '5%' }}>
//                             <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>Filter by Chapter / Topic</Text>
//                         </View>
//                         <ScrollView showsVerticalScrollIndicator={false}>
//                             <View style={[Layout.fullWidth, Layout.paddingForCard, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, marginTop: '5%', height: '500' }]}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Introduction to Electric Field</Text>
//                                 <View style={[Layout.row, Layout.justifyContentBetween, { width: '99%' }]}>
//                                     <Text style={[Fonts.fontSizeSmall,Fonts.fontWeightSmall,{color:Colors.streakTextColor}]}>Drift of electrons & origin of resistance</Text>
//                                     <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
//                                         <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
//                                             {isChecked && (
//                                                 <Ionicons name="checkmark-outline" size={18} color="white" />
//                                             )}
//                                         </View>
//                                     </TouchableOpacity>
//                                 </View>
//                                 <View style={[Layout.row, Layout.justifyContentBetween, { width: '99%' }]}>
//                                     <Text style={[Fonts.fontSizeSmall,Fonts.fontWeightSmall,{color:Colors.streakTextColor}]}>Drift of electrons & origin of resistance</Text>
//                                     <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
//                                         <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
//                                             {isChecked && (
//                                                 <Ionicons name="checkmark-outline" size={18} color="white" />
//                                             )}
//                                         </View>
//                                     </TouchableOpacity>
//                                 </View>
//                                 <View style={[Layout.row, Layout.justifyContentBetween, { width: '99%' }]}>
//                                     <Text style={[Fonts.fontSizeSmall,Fonts.fontWeightSmall,{color:Colors.streakTextColor}]}>Drift of electrons & origin of resistance</Text>
//                                     <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
//                                         <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
//                                             {isChecked && (
//                                                 <Ionicons name="checkmark-outline" size={18} color="white" />
//                                             )}
//                                         </View>
//                                     </TouchableOpacity>
//                                 </View>
//                             </View>
//                         </ScrollView>
//                     </View>
//                 </View>
//             </Modal>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     modalContainer: {
//         flex: 1,
//         justifyContent: 'flex-end',
//         backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     },
//     bottomSheetContent: {
//         height: 500,
//         borderTopLeftRadius: 10,
//         borderTopRightRadius: 10,
//     },
//     center: {
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     slideIndicator: {
//         width: 88,
//         height: 8,
//         backgroundColor: '#2F2B3A',
//         borderRadius: 20,
//         alignSelf: 'center',
//     },
//     checkbox: {
//         width: 20,
//         height: 20,
//         borderRadius: 4,
//         justifyContent: 'center',
//         alignItems: 'center',
//         borderWidth: 1,
//         borderColor: Colors.white
//     },

// });

// export default BookmarkQuestionsFilterBottomsheet;

import React, { useState } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { ScrollView } from "react-native-gesture-handler";
import Ionicons from "react-native-vector-icons/Ionicons";

const BookmarkQuestionsFilterBottomsheet = (props) => {
  const {
    setBookmarkQuestionsFilterBottomsheetVisible,
    bookmarkQuestionsFilterBottomsheetVisible,
    allChapterWithTopics,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [selectedTopics, setSelectedTopics] = useState([]);

  const handleSlideDown = () => {
    setBookmarkQuestionsFilterBottomsheetVisible(false);
  };

  // const handleToggle = (topic) => {
  //   topic.checked = !topic.checked;
  //   console.log(topic);
  // };

  const handleToggle = (topic) => {
    const updatedTopics = [...selectedTopics];
    const existingIndex = updatedTopics.indexOf(topic);

    if (existingIndex !== -1) {
      updatedTopics.splice(existingIndex, 1); // Remove topic if already selected
    } else {
      updatedTopics.push(topic); // Add topic if not selected
    }
    setSelectedTopics(updatedTopics);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={bookmarkQuestionsFilterBottomsheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              {
                backgroundColor: Colors.bottomTabBackgroundColor,
                paddingBottom: "10%",
              },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: "5%" }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Filter by Chapter / Topic
              </Text>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View>
                {allChapterWithTopics?.map((item, index) => (
                  <View
                    key={index}
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      Layout.autoHeight,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 14,
                        marginTop: "5%",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      {item.chapterDesc}
                    </Text>
                    {item.topics.map((topic, index) => (
                      <View
                        key={index}
                        style={[
                          Layout.row,
                          Layout.alignItemsCenter,
                          Layout.justifyContentBetween,
                          { width: "99%" },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor },
                          ]}
                        >
                          {topic.topicDesc}
                        </Text>
                        <TouchableOpacity
                          onPress={() => handleToggle(topic.topicDesc)}
                          activeOpacity={0.8}
                        >
                          <View style={[styles.checkbox]}>
                            {selectedTopics.includes(topic.topicDesc) && ( // Check if topic is selected
                              <Ionicons
                                name="checkmark-outline"
                                size={18}
                                color="white"
                              />
                            )}
                          </View>
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            </ScrollView>
            <View style={[styles.buttonContainer]}>
              <TouchableOpacity
                style={[
                  styles.button,
                ]}
                // onPress={() => handleSearch()}
              >
                <Text style={[Fonts.fontSizeTiny,Fonts.fontWeightLarge,{color:Colors.buttonBackgroundColor}]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.searchButton}
              // onPress={() => handleSearch()}
              >
                <Text style={[Fonts.fontSizeTiny,Fonts.fontWeightLarge,{color:Colors.CardBackgroundColor}]}>Search</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  bottomSheetContent: {
    height: 500,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: "#2F2B3A",
    borderRadius: 20,
    alignSelf: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.white,
    marginTop: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  button: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor:Colors.CardBackgroundColor,
    marginRight:3
  },
  searchButton: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor:Colors.buttonBackgroundColor,
    marginLeft:3
  },
});

export default BookmarkQuestionsFilterBottomsheet;
