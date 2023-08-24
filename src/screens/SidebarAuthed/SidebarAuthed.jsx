// import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native'
// import React, { useState } from 'react'
// import { DrawerContent, DrawerContentScrollView, DrawerItem, } from '@react-navigation/drawer';
// import { DrawerActions } from '@react-navigation/native';
// import { useTheme } from '../../hooks';
// import { Colors, } from '../../theme/Variables';
// import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import { useNavigation } from '@react-navigation/native';
// import { ReferandearnBottomsheet } from '../../components';

// const SidebarUnAuthed = (props) => {
//     const { Fonts, Layout, Images, } = useTheme();
//     const navigation = useNavigation();
//     const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] = React.useState(false);

//     const closeDrawer = () => {
//         navigation.dispatch(DrawerActions.closeDrawer());
//     };

//     const goToProfileDetailsScreen = () => {
//         navigation.navigate('ProfileDetails')
//     }

//     const goToSupportScreen = () => {
//         navigation.navigate('SuppportScreen')
//     }

//     const goToAppGuideScreen = () => {
//         navigation.navigate('AppGuideScreen')
//     }

//     return (
//         <View style={[Layout.container]}>
//             <View>
//                 <ReferandearnBottomsheet setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible} referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible} />
//             </View>
//             <DrawerContentScrollView {...props} contentContainerStyle={{ paddingLeft: '4%', paddingRight: '4%', paddingTop: '4%', paddingBottom: '5%' }}>
//                 {/* <DrawerItem
//                 label="Category"
//                 onPress={() => {
//                     props.navigation.navigate('Category');
//                 }}
//             /> */}
//                 <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex' }]}>
//                     <TouchableOpacity onPress={closeDrawer}>
//                         <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
//                             <Image
//                                 style={{ width: 7, height: 11, }}
//                                 source={Images.header.backArrow}
//                                 resizeMode={'contain'}
//                             />
//                             <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '10%' }]}>Profile</Text>
//                         </View>
//                     </TouchableOpacity>
//                 </View>

//                 <TouchableOpacity style={[Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, height: 75, marginTop: '5%', }]} onPress={goToProfileDetailsScreen}>
//                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//                         <View style={{ height: '50', width: 50, borderRadius: 100, backgroundColor: 'gray', justifyContent: 'center', alignItems: 'center' }}>
//                             <AntDesign
//                                 name="user"
//                                 size={30}
//                                 style={{ color: 'white', }}
//                             />
//                         </View>
//                         <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, { flex: 1 }]}>
//                             <View style={{ marginLeft: '6%' }}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Viney Dua</Text>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>+91 9876543210</Text>
//                             </View>
//                             <AntDesign
//                                 name="right"
//                                 size={20}
//                                 style={{ marginLeft: '2%', color: 'white' }}
//                             />
//                         </View>
//                     </View>
//                 </TouchableOpacity>

//                 <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '5%' }]}>SUBSCRIPTIONS</Text>
//                 <View style={[styles.planCard, Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor }]}>
//                     <View style={[styles.backgroundContainerStar, Layout.top0, Layout.right0]}>
//                         <ImageBackground
//                             source={Images.homeScreen.star}
//                             style={[styles.backgroundImage, Layout.fill]}
//                         >
//                         </ImageBackground>
//                     </View>
//                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween]}>
//                         <View style={{ width: '50%' }}>
//                             <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.earnAdisCountCOuponText }]}>Get unlimited access to practice module</Text>
//                             <View style={[Layout.row, Layout.alignItemsCenter, { width: '30%', marginTop: '3%' }]}>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>starting </Text>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}> ₹2,199</Text>
//                             </View>
//                         </View>
//                         <View style={{ width: '40%', marginTop: '3%' }}>
//                             <TouchableOpacity style={[styles.button,]}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>BUY NOW</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//                 <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '5%' }]}>WALLET</Text>

//                 <View style={[styles.reedemCard, Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor }]}>
//                     <View style={[styles.backgroundContainerCoin, Layout.top0, Layout.right0]}>
//                         <ImageBackground
//                             source={Images.homeScreen.backgroundCoin}
//                             style={[styles.backgroundImage, Layout.fill]}
//                         >
//                         </ImageBackground>
//                     </View>
//                     <View style={{ width: '64%' }}>
//                         <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
//                             <Image
//                                 style={{ width: 28, height: 28, marginRight: '5%' }}
//                                 source={Images.header.coin}
//                                 resizeMode={'contain'}
//                             />
//                             <View style={{ width: '95%' }}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>You have 2,882 coins</Text>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '2%' }]}>Redeem your coins to buy assessment tests!</Text>
//                             </View>
//                             <View style={{ width: '40%', marginTop: '3%' }}>
//                                 <TouchableOpacity style={[styles.button,]}>
//                                     <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>REDEEM</Text>
//                                 </TouchableOpacity>
//                             </View>
//                         </View>
//                     </View>
//                 </View>

//                 <View style={[Layout.justifyContentCenter, Layout.alignItemsCenter, { marginTop: '5%' }]}>
//                     <TouchableOpacity style={[Layout.fullWidth, Layout.paddingForCard, { height: 67, backgroundColor: Colors.referAndEarnButton, borderRadius: 16, }]} onPress={() => setreferAndEarnBottomsheetVisible(true)}>
//                         <View style={[Layout.row, Layout.justifyContentBetween, { marginRight: '3%' }]}>
//                             <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>Refer & Earn 100 coins</Text>
//                             <FontAwesome5 name="arrow-right" color={'black'} size={20} style={{ marginRight: '2%' }} />
//                         </View>
//                         <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>Invite your friends today!</Text>
//                     </TouchableOpacity>
//                 </View>
//                 <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '5%' }]}>HELP & SUPPORT</Text>

//                 <View style={[Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, height: 72, marginTop: '3%', }]}>
//                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//                         <Image
//                             style={{ width: 38, height: 38, }}
//                             source={Images.profile.ratingUs}
//                             resizeMode={'contain'}
//                         />
//                         <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, { flex: 1 }]}>
//                             <View style={{ marginLeft: '6%' }}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Rate us</Text>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>Help us with your feedback</Text>
//                             </View>
//                             <AntDesign
//                                 name="right"
//                                 size={20}
//                                 style={{ marginLeft: '2%', color: 'white' }}
//                             />
//                         </View>
//                     </View>
//                 </View>
//                 <TouchableOpacity style={[Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, height: 72, marginTop: '5%', }]} onPress={goToSupportScreen}>
//                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//                         <Image
//                             style={{ width: 38, height: 38, }}
//                             source={Images.profile.supportUs}
//                             resizeMode={'contain'}
//                         />
//                         <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, { flex: 1 }]}>
//                             <View style={{ marginLeft: '6%' }}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Support</Text>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>FAQs and contact us</Text>
//                             </View>
//                             <AntDesign
//                                 name="right"
//                                 size={20}
//                                 style={{ marginLeft: '2%', color: 'white' }}
//                             />
//                         </View>
//                     </View>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={[Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, height: 72, marginTop: '5%', }]} onPress={goToAppGuideScreen}>
//                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//                         <Image
//                             style={{ width: 38, height: 38, }}
//                             source={Images.profile.appGuide}
//                             resizeMode={'contain'}
//                         />
//                         <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, { flex: 1 }]}>
//                             <View style={{ marginLeft: '6%' }}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>App guide</Text>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>Your guide through the app</Text>
//                             </View>
//                             <AntDesign
//                                 name="right"
//                                 size={20}
//                                 style={{ marginLeft: '2%', color: 'white' }}
//                             />
//                         </View>
//                     </View>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={{ marginTop: '10%' }} onPress={() => navigation.navigate('Login')}>
//                     <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightRegular, { color: Colors.buttonTextColor, textAlign: 'center' }]}>LOGOUT</Text>
//                 </TouchableOpacity>
//                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: Colors.buttonTextColor, marginTop: '5%' }]}>Terms of use    Privacy policy </Text>
//                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: Colors.textGray, marginTop: '5%' }]}>APP VERSION 1.2.43432 </Text>
//             </DrawerContentScrollView>
//         </View>

//     )
// }
// export default SidebarUnAuthed

// const styles = StyleSheet.create({
//     loginBtn: {
//         borderWidth: 1,
//         borderRadius: 5,
//         padding: 8,
//         alignItems: 'center',
//         borderColor: '#31569A',
//         height: 42,
//     },
//     loginButtonText: {
//         color: '#31569A',
//         lineHeight: 24,
//     },
//     planCard: {
//         height: '110',
//         borderRadius: 14,
//         marginTop: '3%',
//         elevation: 5,
//         borderBottomWidth: 2,
//         borderBottomColor: Colors.mocksSubTitleColor,
//         borderLeftWidth: 2,
//         borderLeftColor: Colors.mocksSubTitleColor
//     },
//     backgroundContainerStar: {
//         position: 'absolute',
//         width: '95',
//         height: '93',
//     },
//     backgroundImage: {
//         resizeMode: 'cover',
//     },
//     button: {
//         backgroundColor: Colors.buttonBackgroundColor,
//         padding: 10,
//         paddingTop: '11',
//         borderRadius: 9,
//         alignItems: 'center',
//     },
//     reedemCard: {
//         height: '85',
//         borderRadius: 14,
//         marginTop: '3%',
//         elevation: 5,
//     },
//     backgroundContainerCoin: {
//         position: 'absolute',
//         width: '80',
//         height: '77',
//     },
// })

import { StyleSheet, Text, View, Image, ImageBackground } from "react-native";
import React, { useState } from "react";
import {
  DrawerContent,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { DrawerActions } from "@react-navigation/native";
import { useTheme } from "../../hooks";
import { Colors, Opacity } from "../../theme/Variables";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import AntDesign from "react-native-vector-icons/AntDesign";
import { TouchableOpacity } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import { ReferandearnBottomsheet, RateUsBotttomSheet } from "../../components";

const SidebarUnAuthed = (props) => {
  const { Fonts, Layout, Images } = useTheme();
  const navigation = useNavigation();
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [rateUsBottomSheet, setRateUsBottomsheet] = useState(false);

  const closeDrawer = () => {
    navigation.dispatch(DrawerActions.closeDrawer());
  };

  const goToProfileDetailsScreen = () => {
    navigation.navigate("ProfileDetails");
  };

  const goToSupportScreen = () => {
    navigation.navigate("SuppportScreen");
  };

  const goToAppGuideScreen = () => {
    // navigation.navigate('AppGuideScreen')
  };

  return (
    <View style={[Layout.container]}>
      <View>
        <ReferandearnBottomsheet
          setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
          referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
        />
        <RateUsBotttomSheet
          setRateUsBottomsheet={setRateUsBottomsheet}
          rateUsBottomSheet={rateUsBottomSheet}
        />
      </View>
      <View
        style={[
          Layout.row,
          Layout.justifyContentBetween,
          Layout.alignItemsCenter,
          Layout.paddingForFullScreen,
          { paddingBottom: "0%" },
        ]}
      >
        <TouchableOpacity onPress={closeDrawer}>
          <View
            style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
          >
            <Image
              style={{ width: 7, height: 11, top: "-1" }}
              source={Images.header.backArrow}
              resizeMode={"contain"}
            />
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.streakTextColor, marginLeft: "10%" },
              ]}
            >
              Profile
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          paddingLeft: "4%",
          paddingRight: "4%",
          paddingTop: "4%",
          paddingBottom: "2%",
        }}
      >
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 75,
            },
          ]}
          onPress={goToProfileDetailsScreen}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <View
              style={{
                height: "50",
                width: 50,
                borderRadius: 100,
                backgroundColor: "gray",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AntDesign name="user" size={30} style={{ color: "white" }} />
            </View>
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Viney Dua
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  +91 9876543210
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: "5%", opacity: Opacity.opacity },
          ]}
        >
          SUBSCRIPTIONS
        </Text>
        <View
          style={[
            styles.planCard,
            Layout.fullWidth,
            Layout.paddingForCard,
            { backgroundColor: Colors.CardBackgroundColor },
          ]}
        >
          <View
            style={[styles.backgroundContainerStar, Layout.top0, Layout.right0]}
          >
            <ImageBackground
              source={Images.homeScreen.star}
              style={[styles.backgroundImage, Layout.fill]}
            ></ImageBackground>
          </View>
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
            ]}
          >
            <View style={{ width: "50%" }}>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.earnAdisCountCOuponText },
                ]}
              >
                Get unlimited access to practice module
              </Text>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { width: "30%", marginTop: "3%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  starting{" "}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  {" "}
                  ₹2,199
                </Text>
              </View>
            </View>
            <View style={{ width: "40%", marginTop: "3%" }}>
              <TouchableOpacity style={[styles.button]}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  BUY NOW
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: "5%", opacity: Opacity.opacity },
          ]}
        >
          WALLET
        </Text>

        <View
          style={[
            styles.reedemCard,
            Layout.fullWidth,
            Layout.paddingForCard,
            { backgroundColor: Colors.CardBackgroundColor },
          ]}
        >
          <View
            style={[styles.backgroundContainerCoin, Layout.top0, Layout.right0]}
          >
            <ImageBackground
              source={Images.homeScreen.backgroundCoin}
              style={[styles.backgroundImage, Layout.fill]}
            ></ImageBackground>
          </View>
          <View style={{ width: "64%" }}>
            <View
              style={[Layout.display, Layout.row, Layout.justifyContentBetween]}
            >
              <Image
                style={{ width: 28, height: 28, marginRight: "5%" }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <View style={{ width: "95%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  You have 2,882 coins
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor, marginTop: "2%" },
                  ]}
                >
                  Redeem your coins to buy assessment tests!
                </Text>
              </View>
              <View style={{ width: "40%", marginTop: "3%" }}>
                <TouchableOpacity style={[styles.button]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.homeScreenSmallBtnText },
                    ]}
                  >
                    REDEEM
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <View style={{ marginTop: "5%" }}>
          <TouchableOpacity
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              {
                backgroundColor: Colors.referAndEarnButton,
                borderRadius: 16,
                height: 67,
                paddingTop: "2%",
              },
            ]}
            onPress={() => setreferAndEarnBottomsheetVisible(true)}
          >
            <View
              style={[
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
              ]}
            >
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                Refer & Earn 100 coins
              </Text>
              <FontAwesome5 name="arrow-right" color={"black"} size={20} />
            </View>
            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>
              Invite your friends today!
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: "5%", opacity: Opacity.opacity },
          ]}
        >
          HELP & SUPPORT
        </Text>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() => setRateUsBottomsheet(true)}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.ratingUs}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Rate us
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  Help us with your feedback
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={goToSupportScreen}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.supportUs}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Support
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  FAQs and contact us
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={goToAppGuideScreen}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.appGuide}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  App guide
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  Your guide through the app
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ marginTop: "10%" }}
          onPress={() => navigation.navigate("Login")}
        >
          <Text
            style={[
              Fonts.fontSizeLarge,
              Fonts.fontWeightRegular,
              { color: Colors.buttonTextColor, textAlign: "center" },
            ]}
          >
            LOGOUT
          </Text>
        </TouchableOpacity>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.buttonTextColor, marginTop: "5%" },
          ]}
        >
          Terms of use Privacy policy{" "}
        </Text>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.textGray, marginTop: "1%" },
          ]}
        >
          APP VERSION 1.2.43432{" "}
        </Text>
      </DrawerContentScrollView>
    </View>
  );
};
export default SidebarUnAuthed;

const styles = StyleSheet.create({
  loginBtn: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    alignItems: "center",
    borderColor: "#31569A",
    height: 42,
  },
  loginButtonText: {
    color: "#31569A",
    lineHeight: 24,
  },
  planCard: {
    height: "110",
    borderRadius: 14,
    marginTop: "3%",
    elevation: 5,
  },
  backgroundContainerStar: {
    position: "absolute",
    width: "95",
    height: "93",
  },
  backgroundImage: {
    resizeMode: "cover",
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: "11",
    borderRadius: 9,
    alignItems: "center",
  },
  reedemCard: {
    height: "85",
    borderRadius: 14,
    marginTop: "3%",
    elevation: 5,
  },
  backgroundContainerCoin: {
    position: "absolute",
    width: "80",
    height: "77",
  },
});
