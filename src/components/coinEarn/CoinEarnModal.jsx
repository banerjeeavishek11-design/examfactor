// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   Modal,
//   Button,
// } from "react-native";
// import React from "react";

// const CoinEarnModal = ({ visible, onClose }) => {
//   return (
//     <Modal visible={visible} animationType="slide">
//       <View style={styles.modal}>
//         <View style={styles.bottomSheetContent}>
//           <Text>Congratulations</Text>
//           <Text>You have earned 50 coins on your successful sign-up!</Text>
//           <TouchableOpacity onPress={onClose}>
//             <Button title="OK" onPress={onClose} />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default CoinEarnModal;

// const styles = StyleSheet.create({
//   modal: {
//     // height: 200,
//     // backgroundColor: "red",
//   },
//   bottomSheetContent: {
//     minHeight: 450,
//     borderRadius:20,
//     backgroundColor:'red',
//     marginTop:'30'
//     // borderColor: Colors.textGray,
//   },
// });

import React, { useEffect, useState } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Clipboard,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import PrimaryGradient from "../LinearGradient/PrimaryGradient";
import { notifyWarningMessage } from "../../utils/error-toast-API/";
import Toast from "react-native-toast-message";
import { toastConfig } from "../../utils/toast.config";

const ReferandearnBottomsheet = (props) => {
  const { visible, onClose } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [isCodeCopied, setIsCodeCopied] = useState(false);

  useEffect(() => {
    if (isCodeCopied) {
      setIsCodeCopied(false);
      Toast.show({
        type: "success",
        text1: "Success",
        text2: "Coupon Copied",
        position: "bottom",
      });
    }
  }, [isCodeCopied]);

  const handleSlideDown = () => {
    setreferAndEarnBottomsheetVisible(false);
  };

  const handleCopyCode = (code) => {
    setIsCodeCopied(true);
    setTimeout(() => {
      setIsCodeCopied(false);
    }, 3000);
    console.log(code);
  };

  return (
    <View style={styles.container}>
      <Modal visible={visible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: "rgb(240, 199, 86)" },
            ]}
          >
            {/* <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity> */}
            <View style={styles.center}>
              <Image
                style={{
                  width: 86,
                  height: 90,
                  bottom: "75%",
                  borderRadius: 100,
                  borderWidth: 4,
                  borderColor: "#87560C",
                }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
            </View>
            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightTiny,
                  {
                    color: Colors.black,
                    textAlign: "center",
                    top: "-55%",
                    width: "80%",
                  },
                ]}
              >
                Congratulations on your successful sign-up!
              </Text>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.black, textAlign: "center" },
                ]}
              >
                You've earned 50 coins!
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    justifyContent: "flex-end",
    paddingLeft: "4%",
    paddingRight: "4%",
    marginTop: "30%",
  },
  bottomSheetContent: {
    height: 210,
    borderRadius: 12,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
    marginTop: "50%",
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default ReferandearnBottomsheet;
