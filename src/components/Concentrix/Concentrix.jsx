// import React from 'react';
// import { View } from 'react-native';
// import Svg, { Circle, Path } from 'react-native-svg';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// const ConcentricArcs = () => {

//     const radius = 50;
//     const strokeWidth = 10;
//     const startAngleBig = 300;
//     const endAngleBig = 300;


//     const { Layout, Images, Fonts } = useTheme();
//     const startRadiansBig = startAngleBig * (Math.PI / 160);
//     const endRadiansBig = endAngleBig * (Math.PI / 160);

//     const endXBig = radius + radius * Math.cos(endRadiansBig) + strokeWidth / 2;
//     const endYBig = radius + radius * Math.sin(endRadiansBig) + strokeWidth / 2;

//     return (

//         <View style={{ marginTop: '10%' }}>
//             <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
//                 <Svg height={2 * radius + strokeWidth * 2} width={2 * radius + strokeWidth * 2}>
//                     <Path
//                         d={`M ${210} ${310} A ${10} ${10} 0 ${endRadiansBig - startRadiansBig > Math.PI ? 1 : 0
//                             } 1 ${endXBig} ${endYBig}`}
//                         stroke={'#F26D0C'}
//                         fill="none"
//                         strokeWidth={strokeWidth}
//                         strokeLinecap="round"
//                     />
//                 </Svg>
//                 <Svg height={2 * radius + strokeWidth * 2} width={2 * radius + strokeWidth * 2}>
//                     <Path
//                         d={`M ${200} ${200} A ${80} ${40} 0 ${endRadiansBig - startRadiansBig > Math.PI ? 1 : 0
//                             } 1 ${endXBig} ${endYBig}`}
//                         stroke={'blue'}
//                         fill="none"
//                         strokeWidth={strokeWidth}
//                         strokeLinecap="round"
//                     />
//                 </Svg>
//                 <Svg height={2 * radius + strokeWidth * 2} width={2 * radius + strokeWidth * 2}>
//                     <Path
//                         d={`M ${50} ${500} A ${20} ${30} 0 ${endRadiansBig - startRadiansBig > Math.PI ? 1 : 0
//                             } 1 ${endXBig} ${endYBig}`}
//                         stroke={'green'}
//                         fill="none"
//                         strokeWidth={strokeWidth}
//                         strokeLinecap="round"
//                     />
//                 </Svg>
//             </View>
//         </View>

//     );
// };

// export default ConcentricArcs;





import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';

const ConcentricArcs = () => {
    const { Layout, Images, Fonts } = useTheme();
    const radius = 80;
    const strokeWidth = 6;
    const startAngle = 0;
    const endAngle = 180;

    // Calculating start and end angles in radians
    const startRadians = startAngle * (Math.PI / 180);
    const endRadians = endAngle * (Math.PI / 180);

    // Calculating the end point coordinates of the arcs
    const endX = radius + radius * Math.cos(endRadians);
    const endY = radius + radius * Math.sin(endRadians);

    return (
        <View style={{ marginLeft: '20%', top: -30 }}>
            <Svg height={2 * radius + strokeWidth * 2} width={2 * radius + strokeWidth * 2}>
                {/* Orange Semi-Circle */}
                {/* <Path
                    d={`M ${radius} ${radius + strokeWidth / 1} A ${radius} ${radius} 1 0 1 ${endX} ${endY}`}
                    stroke={'#F26D0C'}
                    fill="none"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                /> */}
                {/* Blue Semi-Circle */}
                <Path
                    d={`M ${radius} ${radius + strokeWidth / 2} A ${radius} ${radius} 0 0 0 ${endX} ${endY}`}
                    stroke={'#FDD649'}
                    fill="none"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                />

                {/* Green Semi-Circle */}
                <Path
                    d={`M ${radius} ${radius + strokeWidth / 2} A ${radius} ${radius} 0 1 1 ${endX} ${endY}`}
                    stroke={'#3DD598'}
                    fill="none"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                />
            </Svg>
            <Text style={[{ color: Colors.white }]}>Achievable Score</Text>
        </View>
    );
};

export default ConcentricArcs;











































































































































































































































































































































































































































































//trial code\\

// import React from 'react';
// import { View } from 'react-native';
// import Svg, { Path } from 'react-native-svg';

// const CustomSemiCircle = () => {
//     const radius = 100;
//     const strokeWidth = 10;
//     const center = radius + strokeWidth / 2;
//     const circumference = 2 * Math.PI * radius;

//     const dasharrayRed = [circumference / 3, circumference];
//     const dasharrayGreen = [circumference / 3, circumference / 3 * 2];
//     const dasharrayBlue = [circumference / 3 * 2, circumference / 3];

//     const dashoffsetGreen = -circumference / 3; // Adjusted dash offset for the green segment
//     const dashoffsetBlue = -circumference / 3 * 2; // Adjusted dash offset for the blue segment


//     return (
//         <View>
//             <Svg width={radius * 2} height={radius}>
//                 <Path
//                     d={`M${center} ${center - radius} a${radius} ${radius} 0 0 0 0 ${radius * 2}`}
//                     fill="transparent"
//                     strokeWidth={strokeWidth}
//                     strokeDasharray={dasharrayRed}
//                     strokeDashoffset={0}
//                     stroke="red"
//                 />
//                 <Path
//                     d={`M${center} ${center - radius} a${radius} ${radius} 0 0 0 0 ${radius * 2}`}
//                     fill="transparent"
//                     strokeWidth={strokeWidth}
//                     strokeDasharray={dasharrayGreen}
//                     strokeDashoffset={dashoffsetGreen}
//                     stroke="green"
//                 />
//                 <Path
//                     d={`M${center} ${center - radius} a${radius} ${radius} 0 0 0 0 ${radius * 2}`}
//                     fill="transparent"
//                     strokeWidth={strokeWidth}
//                     strokeDasharray={dasharrayBlue}
//                     strokeDashoffset={dashoffsetBlue}
//                     stroke="blue"
//                 />
//             </Svg>
//         </View>
//     );
// };

// export default CustomSemiCircle;































































































































































































//3rd code
// import React from 'react';
// import { View } from 'react-native';
// import Svg, { Circle, Path } from 'react-native-svg';

// const ConcentricArcs = () => {
//     const radius = 100;
//     const centerX = radius;
//     const centerY = radius;
//     const strokeWidth = 10;

//     return (
//         <View>
//             <Svg width={radius * 2} height={radius + strokeWidth}>
//                 {/* Red Arc */}
//                 <Path
//                     d={`M0 ${radius} A${radius} ${radius} 0 1 1 ${radius * 2} ${radius}`}
//                     fill="none"
//                     stroke="red"
//                     strokeWidth={strokeWidth}
//                 />

//                 {/* Green Arc */}
//                 <Path
//                     d={`M0 ${radius} A${radius} ${radius} 0 1 1 ${radius * 2} ${radius}`}
//                     fill="none"
//                     stroke="green"
//                     strokeWidth={strokeWidth}
//                     strokeDasharray={`${2 * Math.PI * radius - strokeWidth} ${2 * Math.PI * radius}`}
//                     strokeDashoffset={-strokeWidth / 2}
//                 />

//                 {/* Blue Arc */}
//                 <Path
//                     d={`M0 ${radius} A${radius} ${radius} 0 1 1 ${radius * 2} ${radius}`}
//                     fill="none"
//                     stroke="blue"
//                     strokeWidth={strokeWidth}
//                     strokeDasharray={`${2 * Math.PI * radius - 2 * strokeWidth} ${2 * Math.PI * radius}`}
//                     strokeDashoffset={-2 * strokeWidth}
//                 />

//                 {/* Circle */}
//                 <Circle cx={centerX} cy={centerY} r={radius - strokeWidth / 2} fill="none" stroke="black" strokeWidth={strokeWidth} />
//             </Svg>
//         </View>
//     );
// };
// export default ConcentricArcs;


















// 2nd code with ok colors
// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { Svg, Path } from 'react-native-svg';

// const Concentrix = () => {
//     const percentages = [30, 50, 30,];

//     const colors = ['#FF0000', '#0000FF', '#00FF00'];
//     const radius = 130;
//     const strokeWidth = 20;
//     const center = radius + strokeWidth / 2;
//     const startAngle = -Math.PI / 2; // Start at 12 o'clock position


//     const angles = percentages.map(percentage => {
//         const angle = startAngle + (percentage / 100) * Math.PI;
//         return angle;
//     });

//     const paths = angles.map((angle, index) => {
//         const color = colors[index % colors.length];
//         const largeArcFlag = angle - startAngle <= Math.PI ? '0' : '1';

//         const x1 = center + radius * Math.cos(startAngle);
//         const y1 = center + radius * Math.sin(startAngle);
//         const x2 = center + radius * Math.cos(angle);
//         const y2 = center + radius * Math.sin(angle);

//         const pathData = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;

//         return <Path key={index} d={pathData} stroke={color} strokeWidth={strokeWidth} fill="none" />;
//     });

//     return (
//         <View>
//             <Text>Concentrix</Text>
//             <Svg width={radius * 2 + strokeWidth} height={radius + strokeWidth}>
//                 {paths}
//             </Svg>
//         </View>
//     )
// }

// export default Concentrix

// const styles = StyleSheet.create({})


































































































///practice code////
// <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
        //     <Svg
        //         height={2 * radius + strokeWidth * 2}
        //         width={2 * radius + strokeWidth * 2}>
        //         <Path
        //             d={`M ${250} ${390} A ${10} ${10} 0 ${endRadiansBig - startRadiansBig > Math.PI ? 1 : 0
        //                 } 1 ${endXBig} ${endYBig}`}
        //             stroke={'#F26D0C'}
        //             fill="none"
        //             strokeWidth={strokeWidth}
        //             strokeLinecap="round"
        //         />
        //     </Svg>
        //     <Svg
        //         height={2 * radius + strokeWidth * 2}
        //         width={2 * radius + strokeWidth * 2}>
        //         <Path
        //             d={`M ${290} ${850} A ${10} ${10} 0 ${endRadiansBig - startRadiansBig > Math.PI ? 1 : 0
        //                 } 1 ${endXBig} ${endYBig}`}
        //             stroke={'#FDD649'}
        //             fill="none"
        //             strokeWidth={strokeWidth}
        //             strokeLinecap="round"
        //         />
        //     </Svg>
        // </View>