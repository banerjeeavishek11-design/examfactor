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
import { View, Text, Image } from 'react-native';
import { Svg, Path, Circle } from 'react-native-svg';


class ArcComponent extends React.Component {
    render() {
        const scorePercentage = 48;
        const strokeWidth = 5;
        const radius = 100;
        const targetRadius = 5;
        const buffer = 4
        const canvasSize = radius * 2 + strokeWidth + 28 + targetRadius + buffer; // Adjusted canvas size

        const centerX = canvasSize / 2;
        const centerY = canvasSize / 2;

        const targetAngle = (100 - scorePercentage) * 1.80
        const targetX = centerX + radius * Math.cos((targetAngle * Math.PI) / 180);
        const targetY = centerY - radius * Math.sin((targetAngle * Math.PI) / 180);

        const getPathData = (_startAngle, _endAngle) => {
            const startAngleRad = (_startAngle * Math.PI) / 180;
            const endAngleRad = (_endAngle * Math.PI) / 180;
            const startX = centerX + radius * Math.cos(startAngleRad);
            const startY = centerY + radius * Math.sin(startAngleRad);
            const endX = centerX + radius * Math.cos(endAngleRad);
            const endY = centerY + radius * Math.sin(endAngleRad);
            const largeArcFlag = _endAngle - _startAngle <= 180 ? 0 : 1;

            return `M ${startX} ${startY} 
              A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}
            `;
        };

        return (
            <View>
                <Svg width={canvasSize} height={canvasSize}>

                    <Path
                        d={getPathData(-180, -125)}
                        fill="none"
                        stroke="#F26D0C"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                    />
                    <Path
                        d={getPathData(-115, -65)}
                        fill="none"
                        stroke="#FDD649"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                    />
                    <Path
                        d={getPathData(-55, 0)}
                        fill="none"
                        stroke="#3DD598"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                    />
                    <Circle
                        cx={targetX}
                        cy={targetY}
                        r={targetRadius}
                        fill="none"
                        stroke="gray"
                        strokeWidth={28}
                    />
                    <Circle
                        cx={targetX}
                        cy={targetY}
                        r={targetRadius}
                        fill="none"
                        stroke="#fff"
                        strokeWidth={18}
                    />
                    <Circle
                        cx={targetX}
                        cy={targetY}
                        r={targetRadius}
                        fill="none"
                        stroke="#3DD598"
                        strokeWidth={8}
                    />
                    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ color: 'white', textAlign: 'center', marginTop: '25%', fontSize: 20, fontWeight: 700, fontFamily: 'Poppins-Bold' }}>75/<Text style={{ fontSize: 10, fontWeight: 400, fontFamily: 'Poppins-Regular' }}>100</Text></Text>
                        <Text style={{ color: 'white', textAlign: 'center', marginTop: '2%', fontSize: 12, fontWeight: 400, fontFamily: 'Poppins-Regular' }}>Achievable Score</Text>
                        <Text style={[{ color: 'white', textAlign: 'center', width: '60%', fontSize: 10, fontWeight: 400, fontFamily: 'Poppins-Regular' }]}>based on chapters <Text>covered till date</Text></Text>
                    </View>

                </Svg>
            </View>
        );
    }
}

export default ArcComponent;






















































































































































































































































































































































































































































































































































































































































































































































































