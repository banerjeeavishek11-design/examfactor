import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Timer = ({ totalDuration,goToFinishTestSuccessScreen, }) => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(totalDuration);
  const [seconds, setSeconds] = useState(0);
  const navigation = useNavigation();


  useEffect(() => {
      const interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            if (hours === 0) {
              clearInterval(interval); // Stop the timer
              // goToFinishTestSuccessScreen() // submitFuncationCall
              console.log('timercalled')

            } else {
              setHours(hours - 1);
              setMinutes(59);
              setSeconds(59);
            }
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);

      return () => clearInterval(interval);
    }, [seconds, minutes, hours, navigation]);

  const formatTime = (time) => {
    return time < 10 ? `0${time}` : time;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
});

export default Timer;


  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     if (seconds === 1) {
  //       if (minutes === 0) {
  //         setHours(hours - 1);
  //         setMinutes(59);
  //         setSeconds(59);
  //       } else {
  //         setMinutes(minutes - 1);
  //         setSeconds(59);
  //       }
  //     } else {
  //       setSeconds(seconds - 1);
  //     }
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, [seconds, minutes, hours]);

// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Timer = () => {
//   return (
//     <View>
//       <Text>Timer</Text>
//     </View>
//   )
// }

// export default Timer

// const styles = StyleSheet.create({})