import Toast from "react-native-toast-message";

export const notifyMessage = (msg) => {
  Toast.show({
    type: "error",
    text1: "Network Error",
    text2: msg,
    position: "bottom",
  });
};
