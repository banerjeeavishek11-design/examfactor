import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

let interval;

const TimeSpentTimer = ({ pauseTime }) => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // to start the timer
  function startTimer() {
    interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  // to stop the timer
  function stopTimer() {
    clearInterval(interval);
  }

  useEffect(() => {
    // startTimer();
    return () => {
      setSeconds(0);
      setMinutes(0);
      setHours(0);
      stopTimer();
    };
  }, []);

  useEffect(() => {
    if (pauseTime) stopTimer();
    else startTimer();
  }, [pauseTime]);

  // timer useEffects
  useEffect(() => {
    if (seconds >= 60) {
      setSeconds(0);
      setMinutes((prev) => prev + 1);
    }
  }, [seconds]);

  useEffect(() => {
    if (minutes >= 60) {
      setMinutes(0);
      setHours((prev) => prev + 1);
    }
  }, [minutes]);

  useEffect(() => {
    if (hours >= 99) {
      setStart(false);
      setSeconds(60);
      setMinutes(60);
    }
  }, [hours]);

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

export default TimeSpentTimer;
