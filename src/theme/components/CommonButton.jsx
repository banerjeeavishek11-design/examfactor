import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors, FontSize } from '../Variables';

const CommonButton = ({
  title,
  time,
  Question,
  onPress,
  icon,
  text,
  titleColor,
  textItalic,
  subTitleColor,
  subTitle,
  subTitleOpacity,
  timeSubTitle,
  timeSubTitleColor,
  concepts,
  conceptsColor,
  subTitleFontFamily,
  hasBorder,
}) => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const borderColor = hasBorder
    ? { borderColor: '#27D4FA', borderWidth: 1 }
    : '';
  return (
    <TouchableOpacity
      style={[Common.button.commonButton, borderColor]}
      onPress={onPress}
      activeOpacity={onPress ? 0.2 : 1}
    >
      <View
        style={[
          { display: 'flex', flex: 12 },
          Layout.col,
          Layout.justifyContentCenter,
        ]}
      >
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: titleColor, marginTop: '3%' },
          ]}
        >
          {title}
        </Text>
        {timeSubTitle ? (
          <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              { color: timeSubTitleColor, marginTop: '2%' },
            ]}
          >
            {timeSubTitle}
          </Text>
        ) : null}
        {subTitle ? (
          <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              {
                color: subTitleColor,
                marginTop: '2%',
                opacity: subTitleOpacity,
                fontFamily: textItalic,
              },
            ]}
          >
            {subTitle} {Question}
            {time ? (
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  {
                    color: subTitleColor,
                    opacity: subTitleOpacity,
                    fontFamily: textItalic,
                  },
                ]}
              >
                {time} mins
              </Text>
            ) : null}
          </Text>
        ) : null}

        {concepts ? (
          <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              { color: conceptsColor },
            ]}
          >
            {concepts}
          </Text>
        ) : null}
      </View>
      {text ? (
        <View style={{ flex: 5, marginTop: '2%' }}>{text}</View>
      ) : (
        <View style={{ flex: 1, marginTop: '2%' }}>{icon}</View>
      )}
    </TouchableOpacity>
  );
};

export default CommonButton;

const styles = StyleSheet.create({
  image: {
    width: 25,
    height: 12,
    marginLeft: '4%',
  },
});
