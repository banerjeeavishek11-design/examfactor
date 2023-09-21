import "react-native-gesture-handler";
import React from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";
import { store, persistor } from "./store";
import ApplicationNavigator from "./navigators/Application";
import "./translations";
import Toast, {
  BaseToast,
  ErrorToast,
  InfoToast,
} from "react-native-toast-message";
import { Colors } from "../../theme/Variables";

const toastConfig = {
  /*
    'success' type,
  */
  success: (props) => (
    <BaseToast
      {...props}
      style={{
        borderWidth: 2,
        borderLeftWidth: 5,
        borderColor: "#3DD598",
        borderLeftColor: "#3DD598",
        backgroundColor: "#222230",
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 14,
        fontWeight: "400",
        fontFamily: "poppins",
        color: "#3DD598",
      }}
      text2Style={{
        fontFamily: "poppins",
        color: "#3DD598",
      }}
    />
  ),
  /*
    'error' type,
  */
  error: (props) => (
    <ErrorToast
      {...props}
      style={{
        borderWidth: 2,
        borderLeftWidth: 5,
        borderColor: "#FF3A44",
        borderLeftColor: "#FF3A44",
        backgroundColor: "#222230",
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 14,
        fontWeight: "400",
        fontFamily: "poppins",
        color: "#FF3A44",
      }}
      text2Style={{
        fontFamily: "poppins",
        color: "#FF3A44",
      }}
    />
  ),
  /*
    'Info' type,
  */
  info: (props) => (
    <InfoToast
      {...props}
      style={{
        borderWidth: 2,
        borderLeftWidth: 5,
        borderColor: "#FFC727",
        borderLeftColor: "#FFC727",
        backgroundColor: "#222230",
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 14,
        fontWeight: "400",
        fontFamily: "poppins",
        color: "#FFC727",
      }}
      text2Style={{
        fontFamily: "poppins",
        color: "#FFC727",
      }}
    />
  ),
};

const App = () => (
  <Provider store={store}>
    {/**
     * PersistGate delays the rendering of the app's UI until the persisted state has been retrieved
     * and saved to redux.
     * The `loading` prop can be `null` or any react instance to show during loading (e.g. a splash screen),
     * for example `loading={<SplashScreen />}`.
     * @see https://github.com/rt2zz/redux-persist/blob/master/docs/PersistGate.md
     */}
    <PersistGate loading={null} persistor={persistor}>
      <ApplicationNavigator />
      <Toast config={toastConfig} />
    </PersistGate>
  </Provider>
);

export default App;
