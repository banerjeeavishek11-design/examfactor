// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Circularprogressbar = () => {
//   return (
//     <View>
//       <Text>Circularprogressbar</Text>
//     </View>
//   )
// }

// export default Circularprogressbar

// const styles = StyleSheet.create({})


import React from 'react';
import { View, Text } from 'react-native';
import { CircularProgress } from 'react-native-circular-progress';
import Svg, { Text as SvgText } from 'react-native-svg';

const ProgressBar = ({ progress, fontColor, alignment }) => {

    const getAlignment = () => {
        if (alignment === 'right') {
            return 'end';
        } else if (alignment === 'left') {
            return 'start';
        } else {
            return 'middle'; // Default to center alignment
        }
    };

    return (
        <View>
            <Svg>
                <CircularProgress
                    size={70}
                    width={5}
                    fill={progress}
                    tintColor="#3DD598"
                    backgroundColor="#2F2F39"
                    rotation={-90}
                    lineCap="round"
                    arcSweepAngle={360}
                    style={{ transform: [{ rotateZ: '90deg' }] }}
                />
                <SvgText
                    x="50%"
                    y="24%"
                    fontSize="18"
                    fill={'#3DD598'}
                    textAnchor={getAlignment()}
                    alignmentBaseline="central"

                >
                    {progress + '%'}
                </SvgText>
                {/* <Text style={{ marginTop: 20 }}>{progress}%</Text> */}
            </Svg>

        </View>
    );
};

export default ProgressBar;
