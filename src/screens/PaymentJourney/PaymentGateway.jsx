import {
  ActivityIndicator,
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import WebView from 'react-native-webview';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { Text } from 'react-native';

export default PaymentGateway = () => {
  const { Layout, Images, Fonts } = useTheme();
  const { payment } = useRoute().params;
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const checkUrlChange = (getUrl) => {
    console.log('getUrl', getUrl);
    // Regular expression to validate a URL
    const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/;
    if (getUrl && getUrl.url && getUrl.url.match(urlPattern)) {
      const match = getUrl.url.match(/[?&]oId=([^&]+)/);
      if (match) {
        navigation.navigate('PaymentCompleted', {
          orderId: match[1],
        });
      }
    }
  };

  return (
    <>
      {payment && (
        <View
          style={{
            backgroundColor: Colors.screenBackgroundColor,
            height: '100%',
            width: '100%',
          }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={[
                Layout.row,
                Layout.alignItemsCenter,
                { display: 'flex', padding: 10 },
              ]}
            >
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                }}
                source={Images.header.backArrow}
                resizeMode={'contain'}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: 5 },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
          {loading && (
            <View style={styles.loader}>
              <ActivityIndicator
                size='large'
                color={Colors.buttonBackgroundColor}
              />
            </View>
          )}
          <WebView
            // scrollEnabled={false}
            startInLoadingState={true}
            onLoadStart={() => setLoading(true)}
            onLoad={() => setLoading(false)}
            source={{
              html: `
              <body
              style="background-color: #09070E"
              onload="document.forms[0].submit();"
              >
              <form
              name="myFormPost"
              method="POST"
              action="${payment.formUrl}"
              style="
              height: 100%;
              display: flex;
              justify-content: center;
              align-items: center;
              "
              >
              <input
              type="hidden"
              name="orderId"
              value=${payment.id}
              />
              <input
              type="hidden"
              name="access_code"
              value=${payment.accessCode}
              />
              <input
              type="hidden"
              name="encRequest"
              value=${payment.encRequest}
              />
              <button 
              
              style="
              background-color: #27D4FA;
              color: white;
              font-size: 40px;
              border-radius: 10px;
              padding: 20px;
              pointer-events: none;
              "
              type="submit">Loading...</button>
              </form>
              </body>
              `,
            }}
            onNavigationStateChange={(getUrl) => {
              checkUrlChange(getUrl);
            }}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
