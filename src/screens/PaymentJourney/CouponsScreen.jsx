import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Badge } from "react-native-paper";
import { PrimaryGradient } from "../../components";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCoupon } from "../../store/coupons";

const CouponsScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [couponCode, setCouponCode] = useState("");
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { coupons } = useRoute().params;
  const coinCount = useSelector((state) => state.coinStore.coinContainer);
  const selectedCoupon = useSelector((state) => state.coupon.couponDetails);

  useEffect(() => {
    if (selectedCoupon) {
      const index = coupons.findIndex(
        (val) => val.code === selectedCoupon.code
      );
      if (index !== -1) handleSelectedCoupon(index);
    }
  }, []);

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleApplyCoupon = () => {
    if (!couponCode) return;
    const index = coupons.findIndex((val) => val.code === couponCode);
    if (index === -1) return;
    handleSelectedCoupon(index);
  };

  const handleSelectedCoupon = (index) => {
    setSelectedIndex(index);
    dispatch(setSelectedCoupon(coupons[index]));
  };

  const handleRemoveCoupon = () => {
    setSelectedIndex(-1);
    dispatch(setSelectedCoupon(null));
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
        <View
          style={[
            Layout.display,
            Layout.row,
            Layout.alignItemsCenter,
            styles.inputField,
            {
              paddingLeft: 10,
              marginTop: 20,
            },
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
                width: "72%",
              },
            ]}
            placeholder="Enter coupon code"
            placeholderTextColor="#94939B"
            onChangeText={(val) => setCouponCode(val)}
          />
          <TouchableOpacity style={[styles.button]} onPress={handleApplyCoupon}>
            <PrimaryGradient styleProp={[styles.button]}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText },
                ]}
              >
                APPLY
              </Text>
            </PrimaryGradient>
          </TouchableOpacity>
        </View>
        {coupons.length > 0 && (
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                opacity: Opacity.opacity,
                marginTop: "10%",
              },
            ]}
          >
            AVAILABLE COUPONS
          </Text>
        )}
        <ScrollView>
          {coupons.length === 0 ? (
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                Layout.textAlignCenter,
                { color: Colors.textGray, marginTop: "50%" },
              ]}
            >
              No Available Coupons
            </Text>
          ) : (
            coupons.map((val, idx) => (
              <View
                key={val.code}
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  Layout.row,
                  Layout.justifyContentBetween,
                  {
                    // height: 86,
                    borderRadius: 14,
                    backgroundColor: Colors.CardBackgroundColor,
                    marginTop: "4%",
                  },
                ]}
              >
                <View
                // style={{ width: "88%" }}
                >
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {val.code}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightTiny,
                      {
                        color: Colors.white,
                        marginTop: "4%",
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    {`Minimum cart value ${val?.discountValue?.minimumCartValue}`}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightTiny,
                      {
                        color: Colors.white,
                        marginTop: "4%",
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    {`Get flat ${val?.discountValue?.discountValue}% off up to ${val?.discountValue?.maximumDiscountedAmount}`}
                  </Text>
                </View>
                <View style={[Layout.justifyContentCenter]}>
                  {selectedIndex === idx ? (
                    <TouchableOpacity onPress={() => handleRemoveCoupon(idx)}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.buttonTextColor },
                        ]}
                      >
                        REMOVE
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => handleSelectedCoupon(idx)}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.buttonTextColor },
                        ]}
                      >
                        APPLY
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))
          )}
        </ScrollView>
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
});
