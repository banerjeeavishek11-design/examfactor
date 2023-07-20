// import { StyleSheet, Text, View,Image } from 'react-native';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import React from 'react'
// import { Header } from '../../components';
// import { Colors } from '../../theme/Variables'
// import { useTheme } from '../../hooks';
// import { FontSize } from '../../theme/Variables';
// import Rightarrow from 'react-native-vector-icons/AntDesign';
// import Downarrow from 'react-native-vector-icons/FontAwesome';


// const LandingPractice = ({ navigation }) => {
//   const { Layout, Images, Fonts } = useTheme();

//   const gotToPracticeStartDiagnosticNudge = () => {
//     navigation.navigate('PracticeStartDiagnosticNudge')
//   }


//   return (
//     <View style={styles.container}>
//       <Header />
//       <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '2%', paddingBottom: '30%' }}>
//         <View style={styles.journeycard}>
//           {/* <Image
//             style={{ width: '100%', height: 325, borderTopLeftRadius: 15, borderTopRightRadius: 15, backgroundColor: '#324E78' }}
//             source={Images.practiceJourney.arrow}
//             resizeMode={'contain'}
//           >
//           </Image> */}
//           <View style={{ padding: '4%', marginTop: '20%' }}>
//             <Image
//               style={{ width: 28, height: 28, alignSelf: 'flex-start' }}
//               source={Images.practiceJourney.arrowIcon}
//               resizeMode={'contain'}
//             />
//             <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.white, top: 10 }]}>Practice Journey</Text>
//             <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.textGray, top: 10 }]}>Practice all units across all subjects </Text>
//           </View>
//           <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]}>
//             <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge]}>START YOUR JOURNEY</Text>
//           </TouchableOpacity>
//         </View>
//         <View style={styles.card}>
//           <Image
//             style={{ width: 45, height: 30, bottom: 0, position: 'absolute', bottom: '105%', alignSelf: 'center' }}
//             source={Images.practiceJourney.cardArrow}
//             resizeMode={'contain'}
//           />
//           <View style={[Layout.row, Layout.justifyContentBetween,]}>
//             <View style={{ width: '60%' }}>
//               <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '8%' }]}>Shorten Your Practice Journey</Text>
//               <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.textGray, marginTop: '8%' }]}>
//                 Take a quick assessment test
//                 and identify your strong areas
//               </Text>
//               <TouchableOpacity style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', marginTop: '3%', }]} onPress={gotToPracticeStartDiagnosticNudge}>
//                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>Assess Now</Text>
//                 <Downarrow name="angle-right" color={'#27D4FA'} size={19} style={{ marginLeft: '5%' }} />
//               </TouchableOpacity>
//             </View>
//             <Image
//               style={{ width: 95, height: 93, marginLeft: '15.5%', borderTopRightRadius: 12, }}
//               source={Images.practiceJourney.search}
//               resizeMode={'contain'}
//             />
//           </View>
//         </View>


//         <View style={[styles.card, { marginTop: '5%' }]}>
//           <View style={[Layout.row, Layout.justifyContentBetween,]}>
//             <View style={{ width: '60%' }}>
//               <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '8%' }]}>Shorten Your Practice Journey</Text>
//               <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.textGray, marginTop: '8%' }]}>
//                 Take a quick assessment test
//                 and identify your strong areas
//               </Text>
//               <TouchableOpacity style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', marginTop: '3%', }]} onPress={gotToPracticeStartDiagnosticNudge}>
//                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>Assess Now</Text>
//                 <Downarrow name="angle-right" color={'#27D4FA'} size={19} style={{ marginLeft: '5%' }} />
//               </TouchableOpacity>
//             </View>
//             <Image
//               style={{ width: 95, height: 93, marginLeft: '15.5%', borderTopRightRadius: 12, }}
//               source={Images.practiceJourney.search}
//               resizeMode={'contain'}
//             />
//           </View>
//         </View>
//       </View>
//     </View>
//   )
// }

// export default LandingPractice

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.screenBackgroundColor,
//   },
//   journeycard: {
//     justifyContent: "center",
//     width: '100%',
//     height: 280,
//     backgroundColor: '#324E78',
//     borderRadius: 10
//   },
//   enrollBtn: {
//     width: '100%',
//     height: 45,
//     borderBottomLeftRadius: 15,
//     borderBottomRightRadius: 15,
//     bottom: 0,
//     position: 'absolute'
//   },
//   card: {
//     backgroundColor: '#22222D',
//     borderRadius: 16,
//     top: '4%',
//     width: '100%',
//     height: 'auto',
//     borderWidth: 1,
//     padding: '4%',
//     paddingTop: 0
//     // paddingLeft: '4%',
//     // paddingRight: '4%',
//     // paddingBottom: '4%'
//   },

// })



import { StyleSheet, Text, View, Image } from 'react-native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState } from 'react'
import { Header } from '../../components';
import { Colors, Opacity } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { Badge, Provider } from 'react-native-paper';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { FontSize } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import { layout } from 'mobile-app-rn/@types/theme';


const LandingPractice = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [coinCount, setCoinCount] = useState(200);

  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };

  const gotToPracticeStartDiagnosticNudge = () => {
    navigation.navigate('PracticeStartDiagnosticNudge')
  }


  return (
    <View style={[Layout.container]}>
      <Header goToCoinScreen={goToCoinScreen} />
      <View style={[Layout.paddingForFullScreen]}>
        <ScrollView>
          <View style={[Layout.paddingForFullScreen, Layout.fullWidth, { backgroundColor: '#2F406D', height: 'auto', borderRadius: 14, paddingLeft: 0, paddingRight: 0, paddingBottom: 0 }]}>
            <View style={[Layout.row, Layout.justifyContentBetween, { paddingLeft: '4%', paddingRight: '4%' }]}>
              <Image
                style={{ width: 78, height: 78, }}
                source={Images.practiceJourney.neoJourney}
                resizeMode="contain"
              />
              <View>
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'right' }]}>CRASH COURSE</Text>
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.progresJourneyCardBorderColor }]}>Customized for exam due in May'23</Text>
              </View>
            </View>
            <View style={{ marginTop: '3%', paddingLeft: '4%', paddingRight: '4%' }}>
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>NEO - Your preparation buddy!</Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, opacity: Opacity.opacity }]}>Knowledge tracing AI tool to access your exam preparedness</Text>
            </View>
            <TouchableOpacity style={[styles.enrollBtn, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor }]} onPress={gotToPracticeStartDiagnosticNudge}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.buttonBackgroundColor }]}>START YOUR NEO JOURNEY</Text>
              <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
            </TouchableOpacity>
          </View>

          <View style={[Layout.paddingForFullScreen, Layout.fullWidth, { backgroundColor: '#2E554E', height: 'auto', borderRadius: 14, paddingLeft: 0, paddingRight: 0, paddingBottom: 0, marginTop: '3%' }]}>
            <View style={[Layout.row, Layout.justifyContentBetween, { paddingLeft: '4%', paddingRight: '4%' }]}>
              <Image
                style={{ width: 54, height: 54, }}
                source={Images.practiceJourney.chapterWise}
                resizeMode="contain"
              />
            </View>
            <View style={{ marginTop: '3%', paddingLeft: '4%', paddingRight: '4%' }}>
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>Chapter-wise preparation</Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, opacity: Opacity.opacity }]}>Work on all or just your weak chapters identified in the NEO journey</Text>
            </View>
            <TouchableOpacity style={[styles.enrollBtn, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor }]}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.buttonBackgroundColor }]}>START CHAPTER-WISE</Text>
              <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  )
}

export default LandingPractice

const styles = StyleSheet.create({
  enrollBtn: {
    width: '100%',
    height: 55,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    marginTop: '4%'
  },
})