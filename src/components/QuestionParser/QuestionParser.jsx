import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import MathJax from "../mathJax/MathJax";

const mmlOptions = {
  styles: {
    "#formula": {
      color: "white",
      "font-family": "Poppins-SemiBold",
    },
  },
  jax: ["input/MathML"],
};
const mathjaxStyles = {
  mathjaxContainer: {
    backgroundColor: "transparent",
  },
};

const QuestionParser = ({ content }) => {
  const [parsed, setParsed] = useState([]);
  useEffect(() => {
    if (content?.length) {
      structureData();
    }
  }, [content]);

  const structureData = () => {
    const temp = [];
    let text = "";
    let flag = false;
    let data = "";
    content.forEach((ele, i) => {
      if (ele.contentType === "TEXT") {
        if (ele.startPosition === "NEW_LINE" && i > 0) {
          data = text;
          flag = true;
          text = "";
        } else text += ele.data;
        if (i + 1 === content.length) flag = true;
      }
      if (ele.contentType === "IMAGE" || ele.contentType === "TABLE") {
        flag = true;
        if (i > 0 && text) {
          temp.push({
            contentType: ele.contentType,
            data: text,
          });
          text = "";
        }
      }
      if (ele.contentType === "IMAGE") {
        data = ele.data;
      }
      if (ele.contentType === "TABLE") {
        data = ele.dataTableContent;
      }
      if (flag) {
        flag = false;
        temp.push({
          contentType: ele.contentType,
          data,
        });
      }
    });
  };
  return (
    <View>
      <Text>QuestionParser</Text>
    </View>
  );
};

export default QuestionParser;

const styles = StyleSheet.create({});
