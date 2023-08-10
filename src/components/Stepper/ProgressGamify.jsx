import { StyleSheet, ScrollView, Dimensions } from 'react-native'
import React from 'react'
import Svg, {Path} from 'react-native-svg';
import * as PathHelper from './PathHelper';

const {width} = Dimensions.get('screen');
const ProgressGamify = () => {
  let month = 5;
  let totalDays = this.month * 30;

  let leaderLineProperty = {
    lineWidth: width - 180,
    radius: 50,
  };

  let path = PathHelper.getPath(month, PathHelper.LeaderPathProperty);
  
  let pathSegmentArray = PathHelper.getPathProperty(
    path,
    totalDays,
    20,
  );

  let area = PathHelper.calculateProgressArea(
    totalDays,
    pathSegmentArray,
  );

  return (
    <ScrollView style={{flex: 1}}>
    <Svg style={{width: '100%', height: this.month * 100 + 120}}>
      <Path
        d={area}
        stroke="black"
        strokeWidth={1}
        fill="red"
        fillRule="evenodd"
      />
    </Svg>
  </ScrollView>
  )
}

export default ProgressGamify

const styles = StyleSheet.create({})