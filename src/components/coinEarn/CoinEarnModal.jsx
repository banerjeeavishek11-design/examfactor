
import React from "react";
import {
  View,
  Modal,
  StyleSheet,
  Text,
  Image,

} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";

const CoinEarnModal = (props) => {
  const { visible, onClose } = props;
  const { Layout, Images, Fonts } = useTheme();
  return (
    <View style={styles.container}>
      <Modal visible={visible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: "rgb(240, 199,99)" },
            ]}
          >
            <View style={styles.center}>
              <Image
                style={{
                  width: 86,
                  height: 86,
                  bottom: "60%",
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
    paddingLeft: "8%",
    paddingRight: "8%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 1,
  },
  bottomSheetContent: {
    height: 200,
    borderRadius: 12,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
    marginTop: "90%",
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default CoinEarnModal;
