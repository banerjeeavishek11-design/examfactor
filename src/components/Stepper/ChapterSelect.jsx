import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { useTheme } from "../../hooks";
import { Colors } from "../../theme/Variables";

const ChapterSelect = ({ isCompleted, reverse, name }) => {
  const { Images } = useTheme();
  if (reverse) {
    return (
      <View
        style={[
          styles.chapter,
          {
            transform: [{ translateX: -100 }],
          },
        ]}
      >
        <Text
          style={[styles.chapterText, { paddingRight: 10 }]}
          numberOfLines={3}
        >
          {name}
        </Text>
        <Image
          style={[styles.image]}
          source={
            isCompleted
              ? Images.practiceJourney.completedIcon
              : Images.practiceJourney.lockedIcon
          }
          resizeMode={"contain"}
        />
      </View>
    );
  } else {
    return (
      <View
        style={[
          styles.chapter,
          {
            transform: [{ translateX: -5 }],
          },
        ]}
      >
        <Image
          style={[
            styles.image,
            {
              paddingRight: 10,
            },
          ]}
          source={
            isCompleted
              ? Images.practiceJourney.completedIcon
              : Images.practiceJourney.lockedIcon
          }
          resizeMode={"contain"}
        />
        <Text
          style={[
            styles.chapterText,
            {
              paddingLeft: 10,
            },
          ]}
          numberOfLines={3}
        >
          {name}
        </Text>
      </View>
    );
  }
};

export default ChapterSelect;

const styles = StyleSheet.create({
  chapter: {
    flexDirection: "row",
  },
  chapterText: {
    color: Colors.white,
    fontSize: 12,
  },
  image: {
    width: 20,
    height: 20,
    zIndex: 5,
  },
});
