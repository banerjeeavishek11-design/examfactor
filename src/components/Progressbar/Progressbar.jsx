import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";

const ProgressBar = ({ percentage }) => {
  const { Layout, Images, Fonts } = useTheme();
  const progressWidth = `${percentage}%`;
  return (
    <View style={styles.progressBarContainer}>
      <View style={[Layout.display, Layout.row]}>
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightSmall,
            {
              color: Colors.white,
              position: "absolute",
              top: -30,
              fontFamily: "Poppins-Medium",
            },
          ]}
        >
          Practice Journey
        </Text>
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightSmall,
            {
              color: Colors.white,
              position: "absolute",
              top: -30,
              fontFamily: "Poppins-Medium",
              marginLeft: "74%",
            },
          ]}
        >{`${percentage}% Complete`}</Text>
      </View>
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBar, { width: progressWidth }]} />
      </View>
    </View>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  progressBarContainer: {
    width: "90%",
    height: 3,
    top: -50,
    backgroundColor: "#474752",
    borderRadius: 5,
    position: "relative",
  },
  progressBarBackground: {
    flex: 1,
    borderRadius: 5,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#FF575F",
  },
});
