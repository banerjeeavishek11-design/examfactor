import { StyleSheet, Text, View,Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React from 'react'
import { Header } from '../../components';
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { FontSize } from '../../theme/Variables';
import Rightarrow from 'react-native-vector-icons/AntDesign';
import Downarrow from 'react-native-vector-icons/FontAwesome';


const LandingPractice = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();

  const gotToPracticeStartDiagnosticNudge = () => {
    navigation.navigate('PracticeStartDiagnosticNudge')
  }


  return (
    <View style={styles.container}>
      <Header />
      <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '2%', paddingBottom: '30%' }}>
        <View style={styles.journeycard}>
          {/* <Image
            style={{ width: '100%', height: 325, borderTopLeftRadius: 15, borderTopRightRadius: 15, backgroundColor: '#324E78' }}
            source={Images.practiceJourney.arrow}
            resizeMode={'contain'}
          >
          </Image> */}
          <View style={{ padding: '4%', marginTop: '20%' }}>
            <Image
              style={{ width: 28, height: 28, alignSelf: 'flex-start' }}
              source={Images.practiceJourney.arrowIcon}
              resizeMode={'contain'}
            />
            <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.white, top: 10 }]}>Practice Journey</Text>
            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.textGray, top: 10 }]}>Practice all units across all subjects </Text>
          </View>
          <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]}>
            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge]}>START YOUR JOURNEY</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.card}>
          <Image
            style={{ width: 45, height: 30, bottom: 0, position: 'absolute', bottom: '105%', alignSelf: 'center' }}
            source={Images.practiceJourney.cardArrow}
            resizeMode={'contain'}
          />
          <View style={[Layout.row, Layout.justifyContentBetween,]}>
            <View style={{ width: '60%' }}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '8%' }]}>Shorten Your Practice Journey</Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.textGray, marginTop: '8%' }]}>
                Take a quick assessment test
                and identify your strong areas
              </Text>
              <TouchableOpacity style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', marginTop: '3%', }]} onPress={gotToPracticeStartDiagnosticNudge}>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>Assess Now</Text>
                <Downarrow name="angle-right" color={'#27D4FA'} size={19} style={{ marginLeft: '5%' }} />
              </TouchableOpacity>
            </View>
            <Image
              style={{ width: 95, height: 93, marginLeft: '15.5%', borderTopRightRadius: 12, }}
              source={Images.practiceJourney.search}
              resizeMode={'contain'}
            />
          </View>
        </View>

        
        <View style={[styles.card, { marginTop: '5%' }]}>
          <View style={[Layout.row, Layout.justifyContentBetween,]}>
            <View style={{ width: '60%' }}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '8%' }]}>Shorten Your Practice Journey</Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.textGray, marginTop: '8%' }]}>
                Take a quick assessment test
                and identify your strong areas
              </Text>
              <TouchableOpacity style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', marginTop: '3%', }]} onPress={gotToPracticeStartDiagnosticNudge}>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>Assess Now</Text>
                <Downarrow name="angle-right" color={'#27D4FA'} size={19} style={{ marginLeft: '5%' }} />
              </TouchableOpacity>
            </View>
            <Image
              style={{ width: 95, height: 93, marginLeft: '15.5%', borderTopRightRadius: 12, }}
              source={Images.practiceJourney.search}
              resizeMode={'contain'}
            />
          </View>
        </View>
      </View>
    </View>
  )
}

export default LandingPractice

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  journeycard: {
    justifyContent: "center",
    width: '100%',
    height: 280,
    backgroundColor: '#324E78',
    borderRadius: 10
  },
  enrollBtn: {
    width: '100%',
    height: 45,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    bottom: 0,
    position: 'absolute'
  },
  card: {
    backgroundColor: '#22222D',
    borderRadius: 16,
    top: '4%',
    width: '100%',
    height: 'auto',
    borderWidth: 1,
    padding: '4%',
    paddingTop: 0
    // paddingLeft: '4%',
    // paddingRight: '4%',
    // paddingBottom: '4%'
  },

})
