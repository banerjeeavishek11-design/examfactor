import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Badge } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getProductsByProductId } from "../../services/productService";
import {
  saveOrdersAfterPay,
  savePurchaseProduct,
} from "../../services/orderService";
import { notifyMessage } from "../../utils/error-toast-API";
import { getCouponDetails } from "../../services/couponService";

const PaynowAfterEnroll = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const { productId } = useRoute().params;
  const [isChecked, setIsChecked] = useState(false);
  const [productInfo, setProductInfo] = useState([]);
  const [totalAmount, setTotalAmount] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [usedCoin, setUsedCoin] = useState(0);
  const [coupons, setCoupons] = useState([]);
  const [couponsDetails, setCouponsDetails] = useState([]);
  const [couponDiscountValue, setCouponDiscountValue] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [isRemoveMode, setIsRemoveMode] = useState(false);
  const selectedCoupon = useSelector((state) => state.coupon.couponDetails);
  const coinCount = useSelector((state) => state.coinStore.coinContainer);

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  // useEffect(() => {
  //   if (selectedCoupon) {
  //     setCouponDiscount(selectedCoupon.discountValue.maximumDiscountedAmount);
  //     console.log("selectedCoupon", selectedCoupon);
  //   } else {
  //     setCouponDiscount(0);
  //   }
  // }, [selectedCoupon]);

  useEffect(() => {
    if (couponDiscountValue) {
      setCouponDiscount(couponDiscountValue);
      console.log("couponDiscountValue", couponDiscountValue);
    } else {
      setCouponDiscount(0);
    }
  }, [couponDiscountValue]);

  useEffect(() => {
    getProductById();
    getCouponDetailsByToken();
  }, []);

  useEffect(() => {
    let total = productInfo.totalPriceAfterDiscount;
    if (couponDiscount) {
      const temp = total - couponDiscount;
      total = temp > 0 ? temp : 0;
    }
    if (isChecked && coinCount) {
      if (coinCount > total) {
        setUsedCoin(total);
      } else {
        setUsedCoin(coinCount);
      }
      const temp = total - coinCount;
      total = temp > 0 ? temp : 0;
    } else {
      setUsedCoin(0);
    }
    setTotalAmount(total);
  }, [isChecked, couponDiscount]);

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleApplyCoupon = () => {
    // console.log(coupons);
    navigation.navigate("CouponsScreen", {
      coupons,
    });
  };

  const handleToggle = () => {
    setIsChecked(!isChecked);
  };

  const getProductById = async () => {
    getProductsByProductId(productId)
      .then((res) => {
        // console.log("product details", res.data);
        setProductInfo(res.data);
        setTotalAmount(res.data.totalPriceAfterDiscount);
        setCoupons(res.data.coupons);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log("productError", error);
        if (error.response.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching product details");
        }
      });
  };

  const getCouponDetailsByToken = async () => {
    let params = {
      page: 0,
      size: 10,
      active: true,
      categoryId: selectedGoals[0].categoryName,
      examId: selectedGoals[0].exams[0].examId,
    };
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getCouponDetails(accessToken, params)
      .then((res) => {
        let filteredCoupon = res.data.content.filter(
          (ele) => ele.couponType === "GENERAL_DISCOUNT"
        );
        // setCoupons(filteredCoupon);
        setCouponsDetails(filteredCoupon);
      })
      .catch((error) => {
        console.log("consolefromHomeForCoupons", error);
        if (error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching coupon details");
        }
      });
  };

  const goToProductInfositeAfterEnrollment = async (productId) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const orderDetails = {
      couponId: selectedCoupon?.code ? selectedCoupon.code : "",
      orderItems: [
        {
          type: "PRODUCT",
          id: productId,
          quantity: 1,
        },
      ],
      paymentGateway: "CCAVENUE",
      redeemCoin: usedCoin,
      redirectUrl: "examfactor://PaymentCompleted",
    };
    // console.log("saveOrdersAfterPay", orderDetails);
    await saveOrdersAfterPay(accessToken, orderDetails)
      .then((res) => {
        // savePurchasedProductAfterPay(accessToken, res.data.id);
        console.log("savePurchasedProductAfterPay", res.data);
        navigation.navigate("PaymentGateway", {
          payment: res.data,
        });
      })
      .catch((error) => {
        console.log("saveOrdersAfterPay", error);
        if (error.response.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while saving order");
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

  const handleButtonToggle = () => {
    setIsRemoveMode(!isRemoveMode);
  };

  const handleRemoveCoupon = (idx) => {
    // Handle remove coupon logic
    handleButtonToggle();
    setCouponDiscountValue("");
    setCouponCode("");
  };

  const handleSelectedCoupon = (idx, code, discountValue) => {
    setCouponCode(code);
    setCouponDiscountValue(discountValue?.maximumDiscountedAmount || 0);
    handleButtonToggle();
  };

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
           <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
                Layout.paddingForFullScreen,
                {paddingBottom:0}
              ]}
            >
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("ProductInfositeBeforeEnroll")
                }
              >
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
                <View
                  style={[
                    Layout.rowHCenter,
                    Layout.justifyContentBetween,
                    Layout.display,
                  ]}
                >
                  <TouchableOpacity onPress={goToCoinScreen}>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{coinCount}</Text>
                    </View>
                    <Image
                      style={styles.icon}
                      source={Images.header.coin}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          <ScrollView style={[Layout.paddingForFullScreen,{paddingTop:0}]}>
            <ScrollView
              contentContainerStyle={[
                styles.scrollContentContainer,
                { flexGrow: 2, paddingBottom: "30%" },
              ]}
              showsVerticalScrollIndicator={false}
            >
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
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        width: "85%",
                      },
                    ]}
                  >
                    {productInfo?.productName}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontWeightTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.buttonTextColor, marginRight: 5 },
                    ]}
                  >
                    ₹ {Math.floor(productInfo?.totalPriceAfterDiscount)}
                  </Text>
                </View>
              </View>

              <View>
                {productInfo?.addonProducts?.length > 0 ? (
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
                    ADD-ONS
                  </Text>
                ) : null}
                {productInfo?.addonProducts?.map((item) => (
                  <View
                    key={item.id}
                    style={[
                      Layout.paddingForCard,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 12,
                      },
                    ]}
                  >
                    <View style={[Layout.rowHCenter]}>
                      <View style={{ width: "80%" }}>
                        <Text
                          style={[
                            Fonts.fontSizeExtraSmall,
                            Fonts.fontWeightLarge,
                            {
                              color: Colors.white,
                              opacity: Opacity.opacity,
                              // width: "80%",
                            },
                          ]}
                        >
                          {item?.name}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeExtraSmall,
                            Fonts.fontWeightLarge,
                            {
                              color: Colors.white,
                              opacity: Opacity.opacity,
                              // width: "80%",
                            },
                          ]}
                        >
                          Price : ₹{item.price}
                        </Text>
                      </View>
                      <TouchableOpacity style={{ marginLeft: "10%" }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.buttonTextColor },
                          ]}
                        >
                          ADD
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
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
                onPress={handleApplyCoupon}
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
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    padding: "4%",
                  },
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
                    ₹ {Math.floor(productInfo?.totalPriceAfterDiscount)}
                  </Text>
                </View>
                <View style={styles.horizontalLine} />
                {/* {selectedCoupon && ( */}
                {couponCode && (
                  <>
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        Layout.alignItemsCenter,
                        {
                          marginTop: 10,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Applied Coupon - {couponCode}
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        ₹ {couponDiscountValue}
                      </Text>
                    </View>
                    <View style={styles.horizontalLine} />
                  </>
                )}

                {/* )} */}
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
                    {usedCoin}/{coinCount}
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
                    {/* ₹ {getTotalAmount(productInfo?.totalPriceAfterDiscount)}.00 */}
                    ₹ {totalAmount}.00
                  </Text>
                </View>
              </View>
              {couponsDetails?.map((val, idx) => (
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
                    {/* <TouchableOpacity
                    onPress={() =>
                      isRemoveMode
                        ? handleRemoveCoupon(idx)
                        : handleSelectedCoupon(idx,val?.code,val?.discountValue?.maximumDiscountedAmount)
                    }
                  > */}
                    <TouchableOpacity
                      onPress={() =>
                        isRemoveMode
                          ? handleRemoveCoupon(idx)
                          : handleSelectedCoupon(
                              idx,
                              val?.code,
                              val?.discountValue
                            )
                      }
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.buttonTextColor },
                        ]}
                      >
                        {isRemoveMode ? "REMOVE" : "APPLY"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </ScrollView>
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
                  goToProductInfositeAfterEnrollment(productInfo?.id)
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
  icon: {
    width: 38,
    height: 38,
    marginTop: "-12%",
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    top: "5%",
    zIndex: 5,
    position: "relative",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
});
