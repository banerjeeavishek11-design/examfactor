import { StyleSheet, Text, View, Image } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import { assessmentInsights } from "./AssessmentInsightsDetails";
import { ScrollView } from "react-native-gesture-handler";

const AssessmentInsights = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "0%" }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: "flex" },
          ]}
        >
          <TouchableOpacity onPress={backToHomeScreen}>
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
                  { color: Colors.streakTextColor, marginLeft: "3%" },
                ]}
              >
                Assessment Insights
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen, { paddingTop: "2%" }]}>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.white, opacity: Opacity.opacity },
            ]}
          >
            {assessmentInsights.PRODUCT_PURCHASED.name}
          </Text>
          {assessmentInsights.PRODUCT_PURCHASED.card.map((ele, index) => (
            <View
              key={index}
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.black,
                  borderRadius: 12,
                  marginTop: "2%",
                },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                {ele.title}
              </Text>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, marginTop: "2%" },
                ]}
              >
                {ele.subtitle}
              </Text>
              <View style={styles.box}>
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { paddingHorizontal: 10, top: "4%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    {ele.content}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {ele.percentege}
                  </Text>
                </View>
                <View style={styles.line} />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { paddingHorizontal: 10, top: "13%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    {ele.scoretext}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {ele.scorepercentage}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate("ReportScreen")}
              >
                <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { marginTop: "4%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      Layout.textAlignCenter,
                      { color: Colors.seeAllTextColor },
                    ]}
                  >
                    View Complete Report{" "}
                  </Text>
                  <Image
                    style={{ width: 7, height: 9 }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode={"contain"}
                  />
                </View>
              </TouchableOpacity>
            </View>
          ))}

          <View style={{ marginTop: "5%" }}>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              {assessmentInsights.MATHS_PRACTICE_BUNDLE.name}
            </Text>
            {assessmentInsights.PRODUCT_PURCHASED.card.map((ele, index) => (
              <View
                key={index}
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  Layout.autoHeight,
                  {
                    backgroundColor: Colors.black,
                    borderRadius: 12,
                    marginTop: "4%",
                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  {ele.title}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginTop: "2%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  {ele.subtitle}
                </Text>
                <View style={styles.box}>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      { paddingHorizontal: 10, top: "4%" },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      {ele.content}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white },
                      ]}
                    >
                      {ele.percentege}
                    </Text>
                  </View>
                  <View style={styles.line} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      { paddingHorizontal: 10, top: "13%" },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      {ele.scoretext}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white },
                      ]}
                    >
                      {ele.scorepercentage}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => navigation.navigate("ReportScreen")}
                >
                  <View
                    style={[
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: "4%" },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        Layout.textAlignCenter,
                        { color: Colors.seeAllTextColor },
                      ]}
                    >
                      View Complete Report{" "}
                    </Text>
                    <Image
                      style={{ width: 7, height: 9 }}
                      source={Images.assessment.seeAllArrow}
                      resizeMode={"contain"}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AssessmentInsights;

const styles = StyleSheet.create({
  box: {
    width: "100%",
    height: 100,
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 10,
    position: "relative",
    marginTop: "5%",
  },
  line: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    borderBottomWidth: 1,
    borderBottomColor: "white",
    marginHorizontal: -1,
  },
});
