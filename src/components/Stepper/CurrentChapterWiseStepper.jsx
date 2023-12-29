import { StyleSheet, Text, View, Button } from 'react-native';
import React from 'react';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';

const ChapterWiseStepper = (props) => {
  const { Layout, Fonts } = useTheme();
  const { data, handleCheckbox, handleReset } = props;

  return (
    <View>
      <View
        style={[
          Layout.fullWidth,
          Layout.paddingForCard,
          Layout.autoHeight,
          { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14 },
        ]}
      >
        <View style={[{ display: 'flex', marginTop: '5%' }, Layout.col]}>
          {data.map((ele, index, arr) => (
            <View
              key={index}
              style={[
                { display: 'flex' },
                Layout.row,
                Layout.justifyContentBetween,
              ]}
            >
              <View style={[{ display: 'flex', width: '95%' }, Layout.row]}>
                <View style={{ alignItems: 'center' }}>
                  {index == 0 ? (
                    <TouchableOpacity
                      onPress={() => handleCheckbox(ele.id)}
                      style={[
                        ele.isSelected ? styles.checkBox : styles.uncheckBox,
                      ]}
                    >
                      {ele.isSelected && (
                        <AntDesign name='check' color={'black'} size={15} />
                      )}
                    </TouchableOpacity>
                  ) : (
                    <View
                      style={[
                        styles.stepperBox,
                        {
                          borderColor: !ele.completedStatus
                            ? '#4E4E58'
                            : '#3DD598',
                          backgroundColor: !ele.completedStatus
                            ? '#222230'
                            : '#3DD598',
                        },
                      ]}
                    ></View>
                  )}
                  <View>
                    {index != data.length - 1 ? (
                      <View
                        style={[
                          styles.stepperBoxVerticalLine,
                          {
                            backgroundColor:
                              ele.completedStatus &&
                              arr.filter((ele) => ele.completedStatus).length -
                                1 !=
                                index
                                ? '#3DD598'
                                : '#4E4E58',
                          },
                        ]}
                      ></View>
                    ) : null}
                  </View>
                </View>
                {index == 0 ? (
                  <View
                    style={[
                      Layout.row,
                      Layout.justifyContentBetween,
                      { width: '100%' },
                    ]}
                  >
                    <View style={{ marginLeft: '5%', top: -3 }}>
                      <Text style={[styles.stepperText,Fonts.fontSizeTiny,Fonts.fontWeightSmall, { color: '#FFFFFF' }]}>
                        {ele.name}
                      </Text>
                    </View>
                    {ele.topicId && ele.completedStatus && (
                      <TouchableOpacity
                        style={{ top: -3 }}
                        onPress={() => handleReset(ele.topicId)}
                      >
                        <SimpleLineIcons
                          name='reload'
                          color={Colors.white}
                          size={22}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                ) : (
                  <View style={[Layout.row]}>
                    <View style={{ marginLeft: 10 }}>
                      <Text
                        style={[
                          styles.stepperText,
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: ele.completedStatus ? '#3DD598' : '#96A7AF',
                          },
                        ]}
                      >
                        {ele.name}
                      </Text>
                    </View>
                    {!ele.weak ? (
                      <AntDesign
                        name='star'
                        color={'#FFAB48'}
                        size={16}
                        style={{ marginLeft: '2%' }}
                      />
                    ) : null}
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default ChapterWiseStepper;

const styles = StyleSheet.create({
  stepperBox: {
    width: 16,
    height: 16,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperBoxVerticalLine: {
    width: 1.5,
    height: 30,
    backgroundColor: '#3DD598',
  },

  checkBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#7AF4FC',
    backgroundColor: '#7AF4FC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  uncheckBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#4E4E58',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
