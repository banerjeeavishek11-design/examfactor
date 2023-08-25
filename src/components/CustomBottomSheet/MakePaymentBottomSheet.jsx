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
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { useNavigation } from "@react-navigation/native";
import { ScrollView } from "react-native-gesture-handler";

const MakePaymentBottomSheet = (props) => {
  const navigation = useNavigation();
  const { setmakePaymentBottomSheetVisible, makePaymentBottomSheetVisible } =
    props;
  const { Layout, Images, Fonts } = useTheme();
  const [selectedPlan, setSelectedPlan] = useState(null);

  const planOptions = [
    { months: 3, price: 2199 },
    { months: 6, price: 3999 },
    { months: 12, price: 6999 },
  ];

  const handleSlideDown = () => {
    setmakePaymentBottomSheetVisible(false);
  };

  const selectPlan = (price, months, index) => {
    setSelectedPlan(index);
    console.log(price, months);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={makePaymentBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          {/* <ScrollView> */}
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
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
            <View style={{ marginTop: "5%", width: "70%" }}>
              <Text
                style={[
                  Fonts.fontSizeLarge,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Get unlimited access to practice tools
              </Text>
            </View>

            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "3%",
                },
              ]}
            >
              SELECT PLAN
            </Text>
            <View>
              {planOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.SectionStyle,
                    selectedPlan === index && {
                      borderColor: Colors.buttonBackgroundColor,
                    },
                  ]}
                  onPress={() => selectPlan(option.price, option.months, index)}
                >
                  <View style={[Layout.row]}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, flex: 10 },
                      ]}
                    >
                      ₹ {option.price}{" "}
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.streakTextColor,
                            opacity: Opacity.opacity,
                          },
                        ]}
                      >
                        {option.months} months
                      </Text>
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <View style={{ justifyContent: "flex-end", marginTop: "10%" }}>
              <TouchableOpacity
                style={[styles.button]}
                onPress={() => navigation.navigate("PayNowScreen")}
              >
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  MAKE PAYMENT
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          {/* </ScrollView> */}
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
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  bottomSheetContent: {
    height: 460,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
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
  line: {
    position: "absolute",
    top: "70%",
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: "white",
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: "center",
  },
  SectionStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    width: "100%",
    height: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingLeft: "4%",
    borderColor: "1px solid rgba(255, 255, 255, 0.2)",
  },
});

export default MakePaymentBottomSheet;

// import React, { useState } from 'react';
// import { View, Button, Modal, StyleSheet, TouchableOpacity, Text, Image, ScrollView } from 'react-native'; // Import ScrollView
// import { Colors, Opacity } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import AntDesign from 'react-native-vector-icons/AntDesign';

// const MakePaymentBottomSheet = (props) => {
//     const { setmakePaymentBottomSheetVisible, makePaymentBottomSheetVisible } = props;
//     const { Layout, Images, Fonts } = useTheme();

//     const handleSlideDown = () => {
//         setmakePaymentBottomSheetVisible(false);
//     };

//     const planOptions = [
//         { months: 3, price: 2199 },
//         { months: 6, price: 3999 },
//         { months: 12, price: 6999 }
//     ];

//     return (
//         <View style={styles.container}>
//             <Modal
//                 visible={makePaymentBottomSheetVisible}
//                 animationType="slide"
//                 transparent={true}
//             >
//                 <View style={styles.modalContainer}>
//                     <ScrollView>
//                         <View style={[styles.bottomSheetContent, Layout.paddingForCard, { backgroundColor: Colors.bottomTabBackgroundColor, }]}>
//                             <TouchableOpacity onPress={handleSlideDown} style={{ position: 'absolute', top: -35, left: "98%" }}>
//                                 <AntDesign name="close" size={24} color="white" />
//                             </TouchableOpacity>
//                             <View style={styles.center}>
//                                 <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
//                                     <AntDesign name="minus" size={24} color="#2F2B3A" />
//                                 </TouchableOpacity>
//                             </View>
//                             <View style={{ marginTop: '5%', width: '60%' }}>
//                                 <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>Get unlimited access to practice tools</Text>
//                             </View>

//                             <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, opacity: Opacity.opacity, marginTop: '3%' }]}>SELECT PLAN</Text>
//                             <View>
//                                 {planOptions.map((option, index) => (
//                                     <TouchableOpacity key={index} style={{ marginTop: '3%' }}>
//                                         <View style={[styles.SectionStyle,]}>
//                                             <View style={[Layout.row]}>
//                                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, flex: 10 }]}>₹ {option.price}   <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, opacity: Opacity.opacity }]}>{option.months} months</Text></Text>
//                                             </View>
//                                         </View>
//                                     </TouchableOpacity>
//                                 ))}
//                             </View>

//                             <View style={{ flex: 1, justifyContent: 'flex-end' }}>
//                                 <TouchableOpacity style={[styles.button]}>
//                                     <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>MAKE PAYMENT</Text>
//                                 </TouchableOpacity>
//                             </View>
//                         </View>
//                     </ScrollView>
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
//         height: 450,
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
//     line: {
//         position: 'absolute',
//         top: '70%',
//         left: 18,
//         right: 18,
//         borderBottomWidth: 1,
//         borderBottomColor: 'white',
//     },
//     button: {
//         backgroundColor: Colors.buttonBackgroundColor,
//         padding: 10,
//         paddingTop: '11',
//         borderRadius: 9,
//         alignItems: 'center',
//     },
//     SectionStyle: {
//         flexDirection: 'row',
//         justifyContent: 'center',
//         alignItems: 'center',
//         borderWidth: 1,
//         width: '100%',
//         height: 50,
//         borderRadius: 10,
//         margin: 6,
//         marginLeft: 0,
//         paddingLeft: '4%',
//         borderColor: '1px solid rgba(255, 255, 255, 0.2)'
//     },
// });

// export default MakePaymentBottomSheet;
