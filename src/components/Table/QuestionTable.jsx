import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";

const QuestionTable = ({ content }) => {
  const { Layout, Fonts } = useTheme();
  useEffect(() => {
    console.log("table content", content);
  }, [content]);

  const titleStyle = [
    Fonts.fontSizeExtraSmall,
    Fonts.fontWeightRegular,
    {
      color: Colors.white,
      opacity: 0.7,
    },
  ];
  const rowTextStyle = [
    Fonts.fontSizeSmall,
    Fonts.fontWeightSmall,
    {
      color: Colors.white,
    },
  ];

  const handleTableRowArray = (cellContent) => {
    return cellContent.map((val) => val.data).join("");
  };

  return (
    <View style={{ marginBottom: 20 }}>
      {content && (
        <View
          style={[
            Layout.fullWidth,
            Layout.autoHeight,
            {
              borderRadius: 14,
              overflow: "hidden",
            },
          ]}
        >
          {/* Table header */}
          <View
            style={{
              flexDirection: "row",

              backgroundColor: Colors.CardBackgroundColor,
            }}
          >
            <View style={[styles.tableHeader]}>
              <Text style={[titleStyle]}>
                {content.tbHeaders[0].contents[0].data}
              </Text>
            </View>
            <View style={{ borderRightWidth: 1, borderColor: "black" }} />
            <View style={[styles.tableHeader]}>
              <Text style={titleStyle}>
                {content.tbHeaders[1].contents[0].data}
              </Text>
            </View>
          </View>
          {/* Table Rows */}
          {content.tbRows.map((row, i) => {
            return (
              <View
                key={row.tableCells[0].cellContents[0].data}
                style={{
                  flexDirection: "row",
                  paddingHorizontal: 10,
                  borderColor: Colors.textGray,
                  backgroundColor:
                    i % 2 === 0
                      ? Colors.leaderBoardCellBackgroundColor
                      : Colors.CardBackgroundColor,
                }}
              >
                <View style={[styles.tableRow]}>
                  <Text style={rowTextStyle}>
                    {handleTableRowArray(row.tableCells[0].cellContents)}
                  </Text>
                </View>
                <View style={{ borderRightWidth: 1, borderColor: "black" }} />
                <View style={[styles.tableRow, { paddingLeft: 10 }]}>
                  <Text style={rowTextStyle}>
                    {handleTableRowArray(row.tableCells[1].cellContents)}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default QuestionTable;

const styles = StyleSheet.create({
  tableHeader: {
    width: "50%",
    marginRight: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  tableRow: {
    width: "50%",
    marginRight: 10,
    paddingVertical: 10,
  },
});
