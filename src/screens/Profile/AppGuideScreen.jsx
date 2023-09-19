// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import { useNavigation } from '@react-navigation/native';

// const AppGuideScreen = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const navigation = useNavigation();
//     return (
//         <View style={[Layout.container]}>
//             <Text>AppGuideScreen</Text>
//         </View>
//     )
// }

// export default AppGuideScreen

// const styles = StyleSheet.create({})

// import { StyleSheet, Text, View,Image,TouchableOpacity } from 'react-native'
// import React,{useState} from 'react'
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import { useNavigation } from '@react-navigation/native';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';

// const SupportScreen = () => {
//     const { Fonts, Layout, Images, } = useTheme();
//     const navigation = useNavigation();
//     const [expanded, setExpanded] = useState(false);

//     const buttons = {
//         DIAGNOSTIC: {
//             name: 'DIAGNOSTIC',
//             buttonDetails: [
//                 { id: 1, title: 'Science  -  Thermodynamics', subTitle: '20 Questions •  30 mins' },
//                 { id: 2, title: 'Physics  -  Magnetism', subTitle: '20 Questions •  30 mins' },
//             ]
//         },
//         MOCKS: {
//             name: 'MOCKS',
//             buttonDetails: [
//                 { id: 1, title: 'Conductors and insulators', subTitle: '20 Questions •  30 mins' },
//                 { id: 2, title: 'Electric potential', subTitle: '20 Questions •  30 mins' },
//             ]
//         },
//         Frequently_Asked_Question: {
//             name: 'Frequently asked questions',
//             buttonDetails: [
//                 { id: 1, title: 'What kind of question will be there?', subTitle: 'The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock & 1 Diagnostic is already Live' },
//                 { id: 2, title: 'How long is this course?' },
//                 { id: 3, title: 'Will there be a report after completion?' },
//                 { id: 4, title: 'How long is this course?' },
//             ]
//         },
//     };
//     var buttonId;
//     const toggleExpanded = (id) => {
//         setExpanded(!expanded);
//         buttonId = id
//         console.log(id)
//     };

//     const goToProfileScreen = () => {
//         navigation.goBack()
//     }

//     return (
//         <View style={[Layout.container]}>
//             <View style={[Layout.paddingForFullScreen,]}>
//                 <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex' }]}>
//                     <TouchableOpacity onPress={goToProfileScreen}>
//                         <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
//                             <Image
//                                 style={{ width: 7, height: 11,tintColor:Colors.streakTextColor,top:-1 }}
//                                 source={Images.header.backArrow}
//                                 resizeMode={'contain'}
//                             />
//                             <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '6%' }]}>Support</Text>
//                         </View>
//                     </TouchableOpacity>
//                 </View>
//                 <Text style={[Fonts.fontSizeTiny,Fonts.fontWeightLarge,{color:Colors.white,marginTop:'3%'}]}>FREQUENTLY ASKED QUESTIONS </Text>
//                 <View style={{ marginTop: '5%' }}>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.Frequently_Asked_Question.name}</Text>
//                     </View>
//                     {buttons.Frequently_Asked_Question.buttonDetails.map((ele) =>
//                         <View style={[styles.arrowView, { backgroundColor: Colors.categoryScreenbuttonBackgroundColor, }]} key={ele.id}>
//                             <TouchableOpacity onPress={() => toggleExpanded(ele.id)}>
//                                 <View style={[Layout.row, Layout.justifyContentBetween]}>
//                                     <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>{ele.title}</Text>
//                                     {(expanded && buttonId === ele.id) ? <FontAwesome name="angle-up" color={'#27D4FA'} size={20} style={{ bottom: 3 }} /> : <FontAwesome name="angle-down" color={'#27D4FA'} size={20} />}
//                                 </View>
//                                 <View>
//                                     {(expanded && buttonId === ele.id) ? (
//                                         <View>
//                                             <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>{ele.subTitle}</Text>
//                                         </View>
//                                     ) : null}
//                                 </View>
//                             </TouchableOpacity>
//                         </View>
//                     )}
//             </View>
//         </View>
//     )
// }

// export default SupportScreen

// const styles = StyleSheet.create({
//     arrowView: {
//         borderRadius: 16,
//         overflow: 'hidden',
//         width: '100%',
//         height: 'auto',
//         borderWidth: 1,
//         padding: '4%',
//         marginTop: '3%'
//     },
// })

import {
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Ionicons from "react-native-vector-icons/Ionicons";
import { ScrollView } from "react-native-gesture-handler";
import AntDesign from "react-native-vector-icons/AntDesign";

var buttonId;

const buttons = {
  Frequently_Asked_Question: {
    name: "FREQUENTLY ASKED QUESTIONS",
    buttonDetails: [
      {
        id: 1,
        title: "What is NEO?",
        subTitle:
          "The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock & 1 Diagnostic is already Live",
      },
      { id: 2, title: "How long is this course?" },
      { id: 3, title: "How can i improve my exam " },
      { id: 4, title: "How long is this course?" },
    ],
  },
};

const ProductInfositeBeforeEnrolling = ({ navigation }) => {
  const { Layout, Images, Fonts, Common } = useTheme();

  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = (id) => {
    setExpanded(!expanded);
    buttonId = id;
    console.log(id);
  };

  const goToProfileScreen = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: "flex" },
          ]}
        >
          <TouchableOpacity onPress={goToProfileScreen}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
            >
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                  top: -1,
                }}
                source={Images.header.backArrow}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: "6%" },
                ]}
              >
                App Guide
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
          <View style={{ marginTop: "5%" }}>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              {buttons.Frequently_Asked_Question.name}
            </Text>
          </View>
          {buttons.Frequently_Asked_Question.buttonDetails.map((ele) => (
            <View
              style={[
                styles.arrowView,
                { backgroundColor: Colors.categoryScreenbuttonBackgroundColor },
              ]}
              key={ele.id}
            >
              <TouchableOpacity onPress={() => toggleExpanded(ele.id)}>
                <View style={[Layout.row]}>
                  <View style={[Layout.row, { width: "95%" }]}>
                    {expanded ? (
                      <Image
                        style={{
                          width: 34,
                          height: 34,
                          tintColor: Colors.buttonTextColor,
                        }}
                        source={Images.homeScreen.smile}
                        resizeMode={"contain"}
                      />
                    ) : null}
                    <Text
                      numberOfLines={2}
                      style={[
                        Fonts.fontSizeExtraSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, marginLeft: "4%" },
                      ]}
                    >
                      {ele.title}
                    </Text>
                  </View>
                  <View style={{ width: "5%" }}>
                    {expanded && buttonId === ele.id ? (
                      <FontAwesome
                        name="angle-up"
                        color={"#27D4FA"}
                        size={20}
                        style={{ bottom: 3, color: Colors.buttonTextColor }}
                      />
                    ) : (
                      <FontAwesome
                        name="angle-down"
                        color={"#27D4FA"}
                        size={20}
                        style={{ color: Colors.buttonTextColor }}
                      />
                    )}
                  </View>
                </View>
                {/* <View>
                                    {(expanded && buttonId === ele.id) ? (
                                        <View>
                                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>{ele.subTitle}</Text>
                                        </View>
                                    ) : null}
                                </View> */}
                <View style={{ alignItems: "center" }}>
                  {expanded && buttonId === ele.id ? (
                    <View>
                      <Image
                        style={{
                          width: 250,
                          height: 196,
                          tintColor: Colors.buttonTextColor,
                        }}
                        source={Images.profile.youtube}
                        resizeMode={"contain"}
                      />
                    </View>
                  ) : null}
                </View>
              </TouchableOpacity>
              {expanded && ele.id === 1 ? (
                <View>
                  <TouchableOpacity
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      Layout.justifyContentBetween,
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.buttonTextColor, marginTop: "3%" },
                      ]}
                    >
                      GO TO NEO JOURNEY
                    </Text>
                    <AntDesign
                      name="arrowright"
                      size={20}
                      style={{ color: Colors.buttonBackgroundColor }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default ProductInfositeBeforeEnrolling;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
    width: "100%",
  },
  arrowView: {
    borderRadius: 14,
    overflow: "hidden",
    width: "100%",
    height: "auto",
    borderWidth: 1,
    padding: "4%",
    marginTop: "3%",
  },
});
