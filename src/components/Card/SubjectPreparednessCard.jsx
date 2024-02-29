import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import Concentrix from '../Concentrix/Concentrix';
import Progressbar from '../Progressbar/Progressbar';

const SubjectPreparednessCard = ({ item }) => {
  const navigation = useNavigation();
  const { Layout, Images, Fonts } = useTheme();

  const handleImproveScore = () => {
    navigation.navigate('ChapterWisePreparation', {
      subjectCode: item.subjectCode,
    });
  };

  return (
    <View
      style={[
        styles.subjectAchieveScoreView,
        // Layout.fullWidth,
        { height: 300, width: '100%' },
      ]}
    >
      <Text
        style={[
          Fonts.fontSizeLarge,
          Fonts.fontSizeExtraSmall,
          { color: Colors.white, marginTop: '5%' },
        ]}
      >
        {item ? item.subject : null}
      </Text>
      <View style={{ marginTop: '3%' }}>
        <Concentrix scorePercentage={item ? item?.achievableScore.toFixed(2) : null} />
      </View>
      <Progressbar percentage={item && item.completionPercentage !== undefined ? item.completionPercentage.toFixed(2) : "0"} />
      <TouchableOpacity style={{ top: '-12%' }} onPress={handleImproveScore}>
        {item?.completionPercentage === 0 ? (
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.buttonTextColor },
            ]}
          >
            CHECK YOUR SCORE
          </Text>
        ) : (
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.buttonTextColor },
            ]}
          >
            IMPROVE YOUR SCORE
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SubjectPreparednessCard;

const styles = StyleSheet.create({
  subjectAchieveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    marginTop: '3%',
    alignItems: 'center',
    paddingBottom: '4%',
  },
});
