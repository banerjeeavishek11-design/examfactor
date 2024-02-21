import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { useTheme } from "../../hooks";

const PaymentFailure = () => {
  const { Layout, Colors, Fonts, Images } = useTheme();

  return (
    <View style={[Layout.paddingForFullScreen]}>
      <View style={[Layout.alignItemsCenter,]}>
        <Image
          source={Images.payment.paymentFailed}
          style={[{ width: 80, height: 80, marginTop: "30%" }]}
        />
      </View>
      <View style={[Layout.alignItemsCenter]}>
        <View
          style={[Layout.alignItemsCenter, { width: "60%", marginTop: "5%" }]}
        >
          <Text
            style={[
              Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              Layout.textAlignCenter,
              { color: Colors.white },
            ]}
          >
            Payment Failure!
          </Text>
        </View>
        <View>
          <Text style={{color:'white'}}>Please try again with a different mode of payment</Text>
        </View>
      </View>
    </View>
  );
};

export default PaymentFailure;

const styles = StyleSheet.create({});
