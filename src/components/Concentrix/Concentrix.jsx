// import React from 'react';
// import { View } from 'react-native';
// import Svg, { Circle, Path } from 'react-native-svg';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// const ConcentricArcs = ({
//     radius,
//     strokeWidth,
//     startAngleBig,
//     endAngleBig,
//     bigColor,
// }) => {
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
//                         d={`M ${300} ${500} A ${30} ${5} 0 ${endRadiansBig - startRadiansBig > Math.PI ? 1 : 0
//                             } 1 ${endXBig} ${endYBig}`}
//                         stroke={'blue'}
//                         fill="none"
//                         strokeWidth={strokeWidth}
//                         strokeLinecap="round"
//                     />
//                 </Svg>
//                 <Svg height={2 * radius + strokeWidth * 2} width={2 * radius + strokeWidth * 2}>
//                     <Path
//                         d={`M ${50} ${800} A ${10} ${10} 0 ${endRadiansBig - startRadiansBig > Math.PI ? 1 : 0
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



//trial code

import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const CustomSemiCircle = () => {
    const radius = 100;
    const strokeWidth = 10;
    const center = radius + strokeWidth / 2;
    const circumference = 2 * Math.PI * radius;

    // Calculate the stroke-dasharray for each color segment
    const dasharrayRed = [circumference / 3, circumference];
    const dasharrayGreen = [circumference / 3, circumference / 3 * 2];
    const dasharrayBlue = [circumference / 3 * 2, circumference / 3];

    return (
        <View>
            <Svg width={radius * 2} height={radius}>
                <Path
                    d={`M${center} ${center - radius} a${radius} ${radius} 0 0 0 0 ${radius * 2}`}
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeDasharray={dasharrayRed}
                    strokeDashoffset={0}
                    stroke="red"
                />
                <Path
                    d={`M${center} ${center - radius} a${radius} ${radius} 0 0 0 0 ${radius * 2}`}
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeDasharray={dasharrayGreen}
                    strokeDashoffset={-circumference / 3}
                    stroke="green"
                />
                <Path
                    d={`M${center} ${center - radius} a${radius} ${radius} 0 0 0 0 ${radius * 2}`}
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeDasharray={dasharrayBlue}
                    strokeDashoffset={-circumference / 3 * 2}
                    stroke="blue"
                />
            </Svg>
        </View>
    );
};

export default CustomSemiCircle;























































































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