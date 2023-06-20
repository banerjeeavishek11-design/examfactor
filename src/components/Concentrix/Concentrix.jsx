// import React from 'react';
// import { View, Text } from 'react-native';
// import Svg, { Path } from 'react-native-svg';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';

// const ConcentricArcs = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const radius = 80;
//     const strokeWidth = 6;
//     const startAngle = 0;
//     const endAngle = 180;

//     // Calculating start and end angles in radians
//     const startRadians = startAngle * (Math.PI / 180);
//     const endRadians = endAngle * (Math.PI / 180);

//     // Calculating the end point coordinates of the arcs
//     const endX = radius + radius * Math.cos(endRadians);
//     const endY = radius + radius * Math.sin(endRadians);

//     return (
//         <View style={{ marginLeft: '20%', top: -30 }}>
//             <Svg height={2 * radius + strokeWidth * 2} width={2 * radius + strokeWidth * 2}>
//                 {/* Orange Semi-Circle */}
//                 <Path
//                     d={`M ${radius} ${radius + strokeWidth / 1} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`}
//                     stroke={'#F26D0C'}
//                     fill="none"
//                     strokeWidth={strokeWidth}
//                     strokeLinecap="round"
//                 />
//                 {/* Blue Semi-Circle */}
//                 <Path
//                     d={`M ${radius} ${radius + strokeWidth / 2} A ${radius} ${radius} 0 0 0 ${endX} ${endY}`}
//                     stroke={'#FDD649'}
//                     fill="none"
//                     strokeWidth={strokeWidth}
//                     strokeLinecap="round"
//                 />

//                 {/* Green Semi-Circle */}
//                 <Path
//                     d={`M ${radius} ${radius + strokeWidth / 2} A ${radius} ${radius} 0 1 1 ${endX} ${endY}`}
//                     stroke={'#3DD598'}
//                     fill="none"
//                     strokeWidth={strokeWidth}
//                     strokeLinecap="round"
//                 />
//             </Svg>
//             <Text style={[{ color: Colors.white }]}>Achievable Score</Text>
//         </View>
//     );
// };

// export default ConcentricArcs;



// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Concentrix = () => {
//     return (
//         <View>
//             <Text>Concentrix</Text>
//         </View>
//     )
// }

// export default Concentrix

// const styles = StyleSheet.create({})



import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, Filter, FeDropShadow } from 'react-native-svg';

const Concentrix = ({ score }) => {
    const radius = 80; // Adjust the radius as per your requirements
    const strokeWidth = 5; // Adjust the stroke width as per your requirements
    const centerX = radius + strokeWidth;
    const centerY = radius + strokeWidth;

    const startAngles = [0, -60, -90]; // Starting angle of the arc in degrees
    const endAngles = [45, 60, 90]; // Ending angle of the arc in degrees
    const circumference = 2 * Math.PI * radius;
    const arcLength = ((endAngles[0] - startAngles[0]) / 360) * circumference;

    const pointerRadius = 5
    return (
        <View style={styles.container}>
            <Svg width={radius * 2 + strokeWidth * 2} height={radius * 2 + strokeWidth * 2}
                transform={`rotate(${-15} ${0} ${0})`}
                fill="red"
            >
                <Circle
                    cx={centerX}
                    cy={centerY}
                    r={4}
                    fill="green"
                    stroke="#ccc0"
                    strokeWidth={strokeWidth}
                />
                <Circle
                    cx={centerX}
                    cy={centerY}
                    r={radius}
                    fill="none"
                    stroke="red"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${arcLength} ${circumference - arcLength}`}
                    strokeDashoffset={(circumference - arcLength) / 2}
                    transform={`rotate(${0} ${centerX} ${centerY})`}
                    strokeLinecap="round"
                />

                <Circle
                    cx={centerX}
                    cy={centerY}
                    r={radius}
                    fill="none"
                    stroke="orange"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${arcLength} ${circumference - arcLength}`}
                    strokeDashoffset={(circumference - arcLength) / 2}
                    transform={`rotate(${60} ${centerX} ${centerY})`}
                    strokeLinecap="round"
                />

                <Circle
                    cx={centerX}
                    cy={centerY}
                    r={radius}
                    fill="none"
                    stroke="green"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${arcLength} ${circumference - arcLength}`}
                    strokeDashoffset={(circumference - arcLength) / 2}
                    transform={`rotate(${120} ${centerX} ${centerY})`}
                    strokeLinecap="round"
                />

                <Circle
                    cx={centerX + radius * Math.cos(-score / Math.PI)}
                    cy={centerY + radius * Math.sin(-score / Math.PI)}
                    r={pointerRadius}
                    fill="#1004FFAA"
                    transform={`rotate(${120} ${centerX} ${centerY})`}
                    strokeLinecap="round"
                    filter="url(#dropShadow)"
                />
                <Circle
                    cx={centerX + radius * Math.cos(-score / Math.PI)}
                    cy={centerY + radius * Math.sin(-score / Math.PI)}
                    r={pointerRadius + 3}
                    fill="none"
                    stroke="#1004FFAA"
                    transform={`rotate(${120} ${centerX} ${centerY})`}
                    strokeLinecap="round"
                />
            </Svg>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Concentrix;























































































































































































































































































































































































































































































































































































































































































































































































