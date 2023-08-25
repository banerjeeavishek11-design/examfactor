import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Tripledot from "react-native-vector-icons/Entypo";
import { ScrollView } from "react-native-gesture-handler";
import { BookmarkQuestionsFilterBottomsheet } from "../../components";

const BookmarkedQuestions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [
    bookmarkQuestionsFilterBottomsheetVisible,
    setBookmarkQuestionsFilterBottomsheetVisible,
  ] = useState(false);
  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "10%" }]}>
        <View
          style={[
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentBetween,
            { paddingBottom: "3%" },
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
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
                  { color: Colors.streakTextColor, marginLeft: "2%" },
                ]}
              >
                Bookmarked Questions (Physics)
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setBookmarkQuestionsFilterBottomsheetVisible(true)}
          >
            {/* <Image
                            style={{ width: 7, height: 11, tintColor: Colors.streakTextColor, top: -1 }}
                            source={Images.header.backArrow}
                            resizeMode={'contain'}
                        /> */}
            <FontAwesome name="sliders" color={"#fff"} size={20} />
          </TouchableOpacity>
        </View>
        <ScrollView>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 16,
                marginBottom: "4%",
              },
            ]}
          >
            <View style={[Layout.row, Layout.justifyContentBetween]}>
              <Text style={[{ color: Colors.white }]}>1.</Text>
              <View style={{ width: "85%" }}>
                <Text style={[{ color: Colors.white }]}>
                  A block of mass 2 kg is moving with a speed of 5 m/s on a
                  frictionless surface. It collides with a stationary block of
                  mass 3 kg. After the collision, the two blocks stick together.
                  What is their common velocity?
                </Text>
                <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { width: "80%", marginTop: "4%" },
                  ]}
                  onPress={() => navigation.navigate("ReportScreen")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    View Solution
                  </Text>
                  <Image
                    style={{
                      width: 7,
                      height: 9,
                      marginLeft: "3%",
                      top: "-1.5",
                    }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode={"contain"}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Tripledot
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 16,
                marginBottom: "4%",
              },
            ]}
          >
            <View style={[Layout.row, Layout.justifyContentBetween]}>
              <Text style={[{ color: Colors.white }]}>1.</Text>
              <View style={{ width: "85%" }}>
                <Text style={[{ color: Colors.white }]}>
                  A block of mass 2 kg is moving with a speed of 5 m/s on a
                  frictionless surface. It collides with a stationary block of
                  mass 3 kg. After the collision, the two blocks stick together.
                  What is their common velocity?
                </Text>
                <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { width: "80%", marginTop: "4%" },
                  ]}
                  onPress={() => navigation.navigate("ReportScreen")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    View Solution
                  </Text>
                  <Image
                    style={{
                      width: 7,
                      height: 9,
                      marginLeft: "3%",
                      top: "-1.5",
                    }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode={"contain"}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Tripledot
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 16,
                marginBottom: "4%",
              },
            ]}
          >
            <View style={[Layout.row, Layout.justifyContentBetween]}>
              <Text style={[{ color: Colors.white }]}>1.</Text>
              <View style={{ width: "85%" }}>
                <Text style={[{ color: Colors.white }]}>
                  A block of mass 2 kg is moving with a speed of 5 m/s on a
                  frictionless surface. It collides with a stationary block of
                  mass 3 kg. After the collision, the two blocks stick together.
                  What is their common velocity?
                </Text>
                <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { width: "80%", marginTop: "4%" },
                  ]}
                  onPress={() => navigation.navigate("ReportScreen")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    View Solution
                  </Text>
                  <Image
                    style={{
                      width: 7,
                      height: 9,
                      marginLeft: "3%",
                      top: "-1.5",
                    }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode={"contain"}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Tripledot
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 16,
                marginBottom: "4%",
              },
            ]}
          >
            <View style={[Layout.row, Layout.justifyContentBetween]}>
              <Text style={[{ color: Colors.white }]}>1.</Text>
              <View style={{ width: "85%" }}>
                <Text style={[{ color: Colors.white }]}>
                  A block of mass 2 kg is moving with a speed of 5 m/s on a
                  frictionless surface. It collides with a stationary block of
                  mass 3 kg. After the collision, the two blocks stick together.
                  What is their common velocity?
                </Text>
                <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { width: "80%", marginTop: "4%" },
                  ]}
                  onPress={() => navigation.navigate("ReportScreen")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    View Solution
                  </Text>
                  <Image
                    style={{
                      width: 7,
                      height: 9,
                      marginLeft: "3%",
                      top: "-1.5",
                    }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode={"contain"}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Tripledot
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 16,
                marginBottom: "4%",
              },
            ]}
          >
            <View style={[Layout.row, Layout.justifyContentBetween]}>
              <Text style={[{ color: Colors.white }]}>1.</Text>
              <View style={{ width: "85%" }}>
                <Text style={[{ color: Colors.white }]}>
                  A block of mass 2 kg is moving with a speed of 5 m/s on a
                  frictionless surface. It collides with a stationary block of
                  mass 3 kg. After the collision, the two blocks stick together.
                  What is their common velocity?
                </Text>
                <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { width: "80%", marginTop: "4%" },
                  ]}
                  onPress={() => navigation.navigate("ReportScreen")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    View Solution
                  </Text>
                  <Image
                    style={{
                      width: 7,
                      height: 9,
                      marginLeft: "3%",
                      top: "-1.5",
                    }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode={"contain"}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Tripledot
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
      <BookmarkQuestionsFilterBottomsheet
        setBookmarkQuestionsFilterBottomsheetVisible={
          setBookmarkQuestionsFilterBottomsheetVisible
        }
        bookmarkQuestionsFilterBottomsheetVisible={
          bookmarkQuestionsFilterBottomsheetVisible
        }
      />
    </View>
  );
};

export default BookmarkedQuestions;

const styles = StyleSheet.create({});
