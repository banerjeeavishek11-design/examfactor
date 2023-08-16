import { StyleSheet, View, Image } from "react-native";
import React from "react";
import Svg, { Path } from "react-native-svg";
import ChapterSelect from "./ChapterSelect";
import { useTheme } from "../../hooks";

const LeaderPathProperty = {
  width: 53,
  radius: 35,
};

function getPath(month, line) {
  let fullPath = "M190 0 L210 50 Q220 80 180 80";
  const leftCurve = `a${line.radius} ${line.radius} 0 0 0 0 ${line.radius * 2}`;
  const rightCurve = `a${line.radius} ${line.radius} 0 0 1 0 ${
    line.radius * 2
  }`;
  let widthInc = 0;
  for (let i = 1; i < month; ++i) {
    widthInc += line.width * 0.4;
    if (i % 2 == 0) {
      if (i == 0) fullPath += `${rightCurve}`;
      else fullPath += `l${widthInc} 0 ${rightCurve}`;
    } else {
      fullPath += `l${-widthInc} 0 ${leftCurve}`;
    }
  }

  fullPath += month % 2 == 0 ? `l${widthInc} 0` : `l${-widthInc} 0`;

  return fullPath;
}

const ProgressGamify = ({ chaptersList }) => {
  const { Images } = useTheme();
  const [chapters, setChapters] = React.useState(chaptersList);
  const [arrowPosition, setArrowPosition] = React.useState({
    top: 30,
    left: 175,
  });
  const initialPosition = {
    top: 55,
    left: 205,
  };
  const secondPosition = {
    top: 110,
    left: 120,
  };
  const [area, setArea] = React.useState("");

  const getHeight = () => {
    // 70px is the height value of the curve
    // 90px is the height value of top section
    const h = (chapters.length - 1) * 70 + 90;
    return h;
  };

  const calculatePosition = () => {
    const deltaVertical = 70;
    const deltaHorizontal = 90;
    const incFactor = 21.3;
    let top = secondPosition.top;
    let left = 0;
    let right = 0;
    const temp = chapters.map((val, index) => {
      if (index == 0) {
        val.top = initialPosition.top;
        val.left = initialPosition.left;
      } else if (index == 1) {
        val.top = secondPosition.top;
        val.left = secondPosition.left;
        left = secondPosition.left;
        right = secondPosition.left;
      } else {
        top += deltaVertical;
        val.top = top;
        if (index % 2 == 0) {
          right -= incFactor;
          val.left = left + deltaHorizontal + incFactor;
        } else {
          left = left + incFactor;
          val.left = right;
        }
      }
      return val;
    });

    setChapters([...temp]);
  };

  const calculateArrowPosition = () => {
    if (!chapters[0].completed) return;
    for (let i = 0; i < chapters.length; i++) {
      if (i > 0 && !chapters[i].completed) {
        setArrowPosition({
          top: chapters[i].top - 25,
          left: chapters[i].left - 30,
        });
        break;
      }
    }
  };

  React.useEffect(() => {
    const path = getPath(chapters.length, LeaderPathProperty);
    setArea(path);
    calculatePosition();
  }, []);

  React.useEffect(() => {
    calculateArrowPosition();
  }, [chapters]);

  return (
    <>
      <View style={{ width: "100%", height: 20 }}></View>
      <View style={[styles.progressContainer]}>
        <Image
          style={[styles.startLine]}
          source={Images.practiceJourney.startLine}
        />
        <Image
          source={Images.practiceJourney.stepperAnimatedIcon}
          style={[
            styles.stepper,
            {
              ...arrowPosition,
            },
          ]}
        />
        {chapters.map((val, index) => (
          <View
            key={val.id}
            style={[
              {
                position: "absolute",
                top: val.top,
                left: val.left,
              },
            ]}
          >
            <ChapterSelect
              isCompleted={val.completed}
              reverse={index % 2 !== 0}
              name={val.name}
            />
          </View>
        ))}
        <Svg
          style={{
            width: "100%",
            height: getHeight(),
          }}
        >
          <Path
            d={area}
            stroke="white"
            strokeWidth={17}
            opacity="0.1"
            fill="none"
            fillRule="evenodd"
          />
          <Path
            d={area}
            stroke="white"
            strokeWidth={2}
            opacity="0.7"
            fill="none"
            fillRule="evenodd"
            strokeDasharray="7 7"
          />
        </Svg>
      </View>
    </>
  );
};

export default ProgressGamify;

const styles = StyleSheet.create({
  progressContainer: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  startLine: {
    width: 32,
    height: 32,
    position: "absolute",
    top: -20,
    left: 177,
  },
  stepper: {
    width: 70,
    height: 70,
    position: "absolute",
    zIndex: 10,
  },
});
