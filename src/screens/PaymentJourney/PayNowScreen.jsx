import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { Badge } from "react-native-paper";
import Ionicons from "react-native-vector-icons/Ionicons";

const PayNowScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [coinCount, setCoinCount] = useState(200);
  const [isChecked, setIsChecked] = useState(false);

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };
  const handleToggle = () => {
    setIsChecked(!isChecked);
    // console.log(data)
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
                  { color: Colors.streakTextColor, marginLeft: "3%" },
                ]}
              >
                Make Payment
              </Text>
            </View>
          </TouchableOpacity>
          <View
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
          </View>
        </View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, opacity: Opacity.opacity, marginTop: "5%" },
          ]}
        >
          YOUR PLAN
        </Text>
        <View
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 100,
              marginTop: "3%",
            },
          ]}
        >
          {/* <View style={[Layout.row]}>
                        <View>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightSmall, { color: Colors.white }]}>₹ 2,199</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '2%' }]}>3 months (₹733/month)</Text>
                        </View>
                        <TouchableOpacity>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.buttonBackgroundColor }]}>Switch Plan</Text>
                        </TouchableOpacity>
                    </View> */}
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "5%" },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              ₹ 2,199
            </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text
                style={[
                  Fonts.fontWeightTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonTextColor, marginRight: 5 },
                ]}
              >
                Switch Plan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, opacity: Opacity.opacity, marginTop: "5%" },
          ]}
        >
          COUPON CODE
        </Text>
        <View
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            Layout.autoHeight,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              marginTop: "3%",
            },
          ]}
        >
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
            ]}
          >
            <View style={[Layout.rowCenter]}>
              <Image
                style={{ width: 16, height: 16 }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, marginLeft: "5%" },
                ]}
              >
                APPLY COUPON
              </Text>
            </View>
            <TouchableOpacity>
              <Image
                style={{ width: 16, height: 16 }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
            </TouchableOpacity>
          </View>
        </View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, opacity: Opacity.opacity, marginTop: "5%" },
          ]}
        >
          BILL DETAILS
        </Text>
        <View
          style={[
            styles.totalNoOfChaptersCard,
            Layout.fullWidth,
            Layout.autoHeight,
            { backgroundColor: Colors.CardBackgroundColor, padding: "4%" },
          ]}
        >
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              {},
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              Item total
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              ₹ 2,199{" "}
            </Text>
          </View>
          <View style={styles.horizontalLine} />
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "5%", marginBottom: "2%" },
            ]}
          >
            <View>
              {/* <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, }]}>Strong areas</Text> */}
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <TouchableOpacity
                  onPress={() => handleToggle()}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.checkbox,
                      isChecked && styles.checkboxChecked,
                    ]}
                  >
                    {isChecked && (
                      <Ionicons
                        name="checkmark-outline"
                        size={18}
                        color="black"
                      />
                    )}
                  </View>
                </TouchableOpacity>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, marginLeft: "8%" },
                  ]}
                >
                  Use Coins
                </Text>
              </View>
            </View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              180
            </Text>
          </View>
          <View style={styles.horizontalLine} />
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "3%" },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              Total
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              ₹ 2,079{" "}
            </Text>
          </View>
        </View>
      </View>
      <View style={{ justifyContent: "flex-end", flex: 1 }}>
        <View style={[styles.buttomView, { backgroundColor: "#1C1827" }]}>
          <TouchableOpacity
            style={[
              styles.enrollBtn,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
              { backgroundColor: Colors.buttonBackgroundColor },
            ]}
          >
            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
              BUY NOW
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default PayNowScreen;

const styles = StyleSheet.create({
  totalNoOfChaptersCard: {
    borderRadius: 14,
    paddingBottom: "5%",
    marginTop: "3%",
  },
  horizontalLine: {
    width: "100%",
    height: 1,
    backgroundColor: "#FFFFFF",
    marginTop: "3%",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.white,
    borderWidth: 1,
  },
  checkboxChecked: {
    backgroundColor: Colors.white,
  },
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    padding: "5%",
    marginTop: "10%",
  },
  enrollBtn: {
    width: "100%",
    height: 48,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
