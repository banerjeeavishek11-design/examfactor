import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Badge } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getProductsByProductId } from "../../services/productService";
import {
  saveOrdersAfterPay,
  savePurchaseProduct,
} from "../../services/orderService";

const PaynowAfterEnroll = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { productId } = route.params;
  const [coinCount, setCoinCount] = useState(200);
  const [isChecked, setIsChecked] = useState(false);
  const [productInfo, setProductInfo] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getProductById();
  }, []);

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleToggle = () => {
    setIsChecked(!isChecked);
    // console.log(data)
  };

  const getProductById = async () => {
    await getProductsByProductId(productId)
      .then((res) => {
        setProductInfo(res.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log("productError", error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
      });
  };

  const goToProductInfositeAfterEnrollment = async (orderDetails) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await saveOrdersAfterPay(accessToken, orderDetails)
      .then((res) => {
        savePurchasedProductAfterPay(accessToken, res.data.id);
        console.log("51", res.data.id);
      })
      .catch((error) => {
        console.log("saveOrdersAfterPay", error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
      });
  };

  const savePurchasedProductAfterPay = async (token, orderId) => {
    await savePurchaseProduct(token, orderId)
      .then((response) => {
        navigation.navigate("ProductInfositeAfterEnroll", { productId });
      })
      .catch((error) => {
        console.log("savePurchasedProductAfterPay", error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
      });
  };

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="white" />
        </View>
      ) : (
        <View style={{flex:1}}>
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
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { display: "flex" },
                  ]}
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
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "15%",
                },
              ]}
            >
              YOUR PRODUCT
            </Text>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.display,
                  Layout.rowCenter,
                  Layout.justifyContentBetween,
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  {productInfo.productName}
                </Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <Text
                    style={[
                      Fonts.fontWeightTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.buttonTextColor, marginRight: 5 },
                    ]}
                  >
                    ₹ {Math.floor(productInfo.totalPrice)}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "5%",
                },
              ]}
            >
              COUPON CODE
            </Text>
            <TouchableOpacity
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
              onPress={() =>navigation.navigate('CouponsScreen')}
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
                    source={Images.profile.discountPercentage}
                    resizeMode={"contain"}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, marginLeft: "8%" },
                    ]}
                  >
                    APPLY COUPON
                  </Text>
                </View>
                <TouchableOpacity>
                  {/* <Image
                style={{ width: 16, height: 16 }}
                source={Images.loginScreenImage.rightArrow}
                resizeMode={"contain"}
              /> */}
                  <AntDesign name="right" size={16} color="white" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "5%",
                },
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
                  ₹ {Math.floor(productInfo.totalPrice)}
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
                onPress={() =>
                  goToProductInfositeAfterEnrollment({
                    couponId: "",
                    orderItems: [
                      {
                        type: "products",
                        id: productInfo.id,
                        quantity: 1,
                      },
                    ],
                  })
                }
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                  PAY NOW
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default PaynowAfterEnroll;

const styles = StyleSheet.create({
  totalNoOfChaptersCard: {
    borderRadius: 14,
    paddingBottom: "5%",
    marginTop: "3%",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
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
