import { StyleSheet, Text, View, Image, TextInput } from "react-native";
import React, { useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { useSelector } from "react-redux";
import { PrimaryGradient } from "../../components";

const CouponsScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const [coinCount, setCoinCount] = useState();
  const navigation = useNavigation();

  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.rowHCenter,
            Layout.justifyContentBetween,
            Layout.display,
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
                  top: -1,
                  tintColor: Colors.streakTextColor,
                }}
                source={Images.header.backArrow}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: "7%" },
                ]}
              >
                Coupon
              </Text>
            </View>
          </TouchableOpacity>
          {/* <View
            style={[
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              Layout.display,
            ]}
          >
            <TouchableOpacity onPress={goToCoinScreen}>
              <View>
                <Image
                  style={{ width: 28, height: 28, marginTop: "20%" }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                <Badge
                  style={{
                    position: "absolute",
                    top: -1,
                    height: 17,
                    width: 27,
                    right: 0,
                    backgroundColor: "#E53777",
                    fontSize: 12,
                    fontWeight: "600",
                  }}
                  visible={coinCount > 0}
                  size={17}
                >
                  {coinCount}
                </Badge>
              </View>
            </TouchableOpacity>
          </View> */}
          <View
            style={[
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              Layout.display,
            ]}
          >
            <TouchableOpacity onPress={goToCoinScreen}>
              <View style={styles.coinContainer}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{getCoinFromRedux}</Text>
                </View>
                <Image
                  style={styles.icon}
                  source={Images.header.coin}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        {/* <View style={[Layout.fullWidth,{height:50,borderWidth:1,borderColor:Colors.white,borderRadius:16,opacity:Opacity.opacity,marginTop:'8%'}]}>

        </View> */}
        <View
          style={[
            Layout.display,
            Layout.row,
            Layout.alignItemsCenter,
            styles.inputField,
            { paddingHorizontal: 12, marginTop: "5%" },
          ]}
        >
          <TextInput
            style={[
              Layout.fullWidth,
              Layout.justifyContentCenter,
              Fonts.textCenter,
              Fonts.fontSizeExtraSmall,
              {
                color: Colors.inputFieldTextColor,
                textAlign: "left",
                paddingLeft: "0%",
                top: ".6%",
                width: "72%",
              },
            ]}
            placeholder="Enter coupon code"
            placeholderTextColor="#94939B"
          />
          <TouchableOpacity style={[styles.button]}>
            <PrimaryGradient styleProp={[styles.button]}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText, top: 1 },
                ]}
              >
                APPLY
              </Text>
            </PrimaryGradient>
          </TouchableOpacity>
        </View>
        {/* <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, opacity: Opacity.opacity, marginTop: "10%" },
          ]}
        >
          AVAILABLE COUPONS
        </Text> */}
        {/* <View
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            Layout.row,
            {
              height: 86,
              borderRadius: 14,
              backgroundColor: Colors.CardBackgroundColor,
              marginTop: "4%",
            },
          ]}
        >
          <View style={{ width: "88%" }}>
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              GRAB15
            </Text>
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                { color: Colors.white, marginTop: "4%",opacity:Opacity.opacity },
              ]}
            >
              Get flat 15% off up to ₹150
            </Text>
          </View>
          <View style={[Layout.justifyContentCenter]}>
            <TouchableOpacity>
              <Text style={[Fonts.fontSizeTiny,Fonts.fontWeightLarge,{color:Colors.buttonTextColor}]}>APPLY</Text>
            </TouchableOpacity>
          </View>
        </View> */}
      </View>
    </View>
  );
};

export default CouponsScreen;

const styles = StyleSheet.create({
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 12,
  },
  button: {
    height: 32,
    width: 86,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  coinContainer: {
    flexDirection: "column",
    alignItems: "center",
  },
  icon: {
    width: 28,
    height: 28,
    marginTop: "-4%",
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    top: "-1%",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
});
