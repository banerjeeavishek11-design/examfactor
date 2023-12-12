import React, { useState } from 'react';
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ratingApp } from '../../services/ratingService';

const starRatings = [
  { id: 1, selected: false },
  { id: 2, selected: false },
  { id: 3, selected: false },
  { id: 4, selected: false },
  { id: 5, selected: false },
];

const RateUsBottomSheet = (props) => {
  const { setRateUsBottomsheet, rateUsBottomSheet } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [selectedRating, setSelectedRating] = useState(0);
  const [submittedRating, setSubmittedRating] = useState(0);

  const handleStarPress = (ratingId) => {
    setSelectedRating(ratingId);
  };

  const handleSlideDown = () => {
    setRateUsBottomsheet(false);
    setSubmittedRating(0);
    setSelectedRating(0);
  };

  const submitRating = async (rating) => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await ratingApp(accessToken, rating)
      .then((res) => {
        setSubmittedRating(res.data);
      })
      .catch((error) => {
        console.log('errorFromRating', error);
      });
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={rateUsBottomSheet}
        animationType='slide'
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: 'absolute', top: -35, left: '98%' }}
            >
              <AntDesign name='close' size={24} color='gray' />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <Text>-</Text>
              </TouchableOpacity>
            </View>

            {submittedRating !== 0 ? (
              <View>
                {submittedRating >= 3 ? (
                  <View
                    style={[
                      Layout.alignItemsCenter,
                      Layout.justifyContentCenter,
                      { marginTop: '6%' },
                    ]}
                  >
                    <Image
                      style={{ width: 80, height: 80 }}
                      source={Images.profile.smileEmoji}
                      resizeMode={'contain'}
                    />
                    <Text
                      style={[
                        Layout.textAlignCenter,
                        Fonts.fontSizeLarge,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginTop: '5%' },
                      ]}
                    >
                      Thanks for your feedback!
                    </Text>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        {
                          backgroundColor: Colors.buttonBackgroundColor,
                          marginTop: '8%',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        RATE US ON APP STORE
                      </Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View
                    style={[
                      Layout.alignItemsCenter,
                      Layout.justifyContentCenter,
                      { marginTop: '10%' },
                    ]}
                  >
                    <Image
                      style={{ width: 80, height: 80 }}
                      source={Images.profile.sadEmoji}
                      resizeMode={'contain'}
                    />
                    <Text
                      style={[
                        Layout.textAlignCenter,
                        Fonts.fontSizeLarge,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginTop: '5%' },
                      ]}
                    >
                      Thanks for your feedback!
                    </Text>
                  </View>
                )}
              </View>
            ) : (
              <View>
                <View style={{ marginTop: '5%' }}>
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightLarge,
                      { color: Colors.white },
                    ]}
                  >
                    How is your experience so far?
                  </Text>
                </View>

                <View style={styles.row}>
                  {starRatings.map((rating) => (
                    <TouchableOpacity
                      key={rating.id}
                      onPress={() => handleStarPress(rating.id)}
                    >
                      <Image
                        style={{
                          width: 48,
                          height: 48,
                          tintColor:
                            rating.id <= selectedRating ? '#FFAB48' : '#585868',
                        }}
                        source={Images.profile.rateUsStar}
                        resizeMode={'contain'}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
                <View style={styles.row}>
                  <Text style={styles.text}>Not satisfied</Text>
                  <Text style={styles.text}>Great</Text>
                </View>

                {selectedRating > 0 && (
                  <View style={{ marginTop: '8%' }}>
                    <TouchableOpacity
                      style={styles.buttonContainer}
                      onPress={() =>
                        submitRating({
                          rating: selectedRating,
                          comment: 'string',
                          feedbacks: ['string'],
                          functionPoint: 'string',
                          functionPointId: 'string',
                        })
                      }
                    >
                      <PrimaryGradient styleProp={[styles.button]}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.homeScreenSmallBtnText },
                          ]}
                        >
                          SUBMIT
                        </Text>
                      </PrimaryGradient>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: 280,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '5%',
  },
  text: {
    textAlign: 'center',
    color: '#7A7A82',
  },
  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 10,
    paddingTop: 11,
    width: '85%',
    borderRadius: 9,
    alignItems: 'center',
    marginTop: '5%',
  },
});

export default RateUsBottomSheet;
