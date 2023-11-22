import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "../../hooks";
import { Colors } from "../../theme/Variables";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { ScrollView } from "react-native-gesture-handler";
import AntDesign from "react-native-vector-icons/Feather";

const CoinhistoryScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );
  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: "flex" },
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
                  // top:2,
                }}
                source={Images.header.backArrow}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: "6%" },
                ]}
              >
                Coins History
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: "flex", marginTop: "4%", paddingBottom: "4%" },
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
            >
              <Image
                style={{
                  width: 28,
                  height: 28,
                }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: "#FAB123", marginLeft: "10%" },
                ]}
              >
                {getCoinFromRedux}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity>
            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
              <Text
                style={[
                  Fonts.fontWeightTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginRight: 5 },
                ]}
              >
                ALL
              </Text>
              <Image
                style={{
                  width: 12,
                  height: 12,
                  top: -2,
                  tintColor: Colors.streakTextColor,
                }}
                source={Images.assessment.downarrow}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
        </View>
        <ScrollView>
          <View
            style={[
              Layout.fullWidth,
              Layout.autoHeight,
              Layout.paddingForCard,
              {
                backgroundColor: Colors.coinScreenCardColor,
                marginTop: "5%",
                borderRadius: 7,
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                // Layout.alignItemsCenter,
                Layout.justifyContentBetween,
              ]}
            >
              <View
                style={[
                  {
                    width: "10%",
                  },
                ]}
              >
                <View
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 100,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "black",
                  }}
                >
                  <AntDesign name="plus-square" color={"green"} size={40} />
                </View>
              </View>
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  { width: "80%", marginTop: "2%" },
                ]}
              >
                <View style={{ marginLeft: "4%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    Sign Up
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.streakTextColor,marginTop:'8%' },
                    ]}
                  >
                    Received
                  </Text>
                </View>
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white,textAlign:'right'},
                    ]}
                  >
                    ₹ 150
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightTiny,
                      { color: Colors.streakTextColor,marginTop:'8%' },
                    ]}
                  >
                    12 Oct 2013
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View
            style={[
              Layout.fullWidth,
              Layout.autoHeight,
              Layout.paddingForCard,
              {
                backgroundColor: Colors.coinScreenCardColor,
                marginTop: "5%",
                borderRadius: 7,
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                // Layout.alignItemsCenter,
                Layout.justifyContentBetween,
              ]}
            >
              <View
                style={[
                  {
                    width: "10%",
                  },
                ]}
              >
                <View
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 100,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "black",
                  }}
                >
                  <AntDesign name="minus-square" color={"red"} size={40} />
                </View>
              </View>
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  { width: "80%", marginTop: "2%" },
                ]}
              >
                <View style={{ marginLeft: "4%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    Sign Up
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.streakTextColor,marginTop:'8%' },
                    ]}
                  >
                    Received
                  </Text>
                </View>
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white,textAlign:'right'},
                    ]}
                  >
                    ₹ 150
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightTiny,
                      { color: Colors.streakTextColor,marginTop:'8%' },
                    ]}
                  >
                    12 Oct 2013
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default CoinhistoryScreen;

const styles = StyleSheet.create({});
