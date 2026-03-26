import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { generateCBCSummary } from "../../utils/cbcAnalysis";

export default function CBCAnalysisScreen() {
  const [cbcData, setCBCData] = useState({
    hemoglobin: "",
    hematocrit: "",
    rbc: "",
    wbc: "",
    platelets: "",
    mcv: "",
  });

  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = () => {
    // Validate inputs
    const allFilled = Object.values(cbcData).every((v) => v.trim() !== "");
    if (!allFilled) {
      Alert.alert("Error", "Please fill in all CBC values");
      return;
    }

    // Convert to numbers
    const numericData = {};
    Object.entries(cbcData).forEach(([key, value]) => {
      numericData[key] = parseFloat(value);
    });

    // Generate analysis
    const result = generateCBCSummary(numericData);
    setAnalysis(result);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🧪 CBC Analysis</Text>

      {!analysis ? (
        <>
          <Text style={styles.sectionTitle}>Enter Your CBC Values</Text>

          <View style={styles.inputSection}>
            {Object.entries(cbcData).map(([key, value]) => (
              <View key={key} style={styles.inputGroup}>
                <Text style={styles.label}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder={`Enter ${key} value`}
                  value={value}
                  onChangeText={(text) =>
                    setCBCData({ ...cbcData, [key]: text })
                  }
                  keyboardType="decimal-pad"
                />
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.analyzeButton}
            onPress={handleAnalyze}
          >
            <Text style={styles.analyzeButtonText}>🔍 Analyze Now</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          {/* Overall Status */}
          <View
            style={[
              styles.statusCard,
              {
                backgroundColor:
                  analysis.overallStatus === "HEALTHY" ? "#E8F5E9" : "#FFF3E0",
              },
            ]}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color:
                  analysis.overallStatus === "HEALTHY" ? "#1B5E20" : "#E65100",
              }}
            >
              {analysis.overallStatus === "HEALTHY"
                ? "✅ All Values are Normal!"
                : "⚠️ Some Values Need Attention"}
            </Text>
          </View>

          {/* All Results */}
          <Text style={styles.sectionTitle}>CBC Results</Text>
          {analysis.allResults.map((result, idx) => (
            <View key={idx} style={styles.resultCard}>
              <View style={styles.resultLeft}>
                <Text style={styles.resultParameter}>
                  {result.parameterName}
                </Text>
                <Text style={styles.resultValue}>{result.value}</Text>
              </View>
              <View
                style={[
                  styles.resultBadge,
                  {
                    backgroundColor:
                      result.status === "NORMAL"
                        ? "#E8F5E9"
                        : result.status === "LOW"
                          ? "#FFEBEE"
                          : "#FFF3E0",
                  },
                ]}
              >
                <Text
                  style={{
                    color:
                      result.status === "NORMAL"
                        ? "#1B5E20"
                        : result.status === "LOW"
                          ? "#C62828"
                          : "#E65100",
                    fontWeight: "bold",
                    fontSize: 12,
                  }}
                >
                  {result.status}
                </Text>
              </View>
            </View>
          ))}

          {/* Health Tips */}
          {analysis.tips.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>💡 Health Tips</Text>
              {analysis.tips.map((tip, idx) => (
                <View key={idx} style={styles.tipCard}>
                  <Text style={styles.tipIcon}>{tip.icon}</Text>
                  <View style={styles.tipContent}>
                    <Text style={styles.tipTitle}>{tip.title}</Text>
                    <Text style={styles.tipText}>{tip.tip}</Text>
                  </View>
                </View>
              ))}
            </>
          )}

          {/* Reset Button */}
          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => {
              setAnalysis(null);
              setCBCData({
                hemoglobin: "",
                hematocrit: "",
                rbc: "",
                wbc: "",
                platelets: "",
                mcv: "",
              });
            }}
          >
            <Text style={styles.resetButtonText}>← Start New Analysis</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 16,
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2196F3",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginTop: 16,
    marginBottom: 12,
  },
  inputSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: "#f9f9f9",
  },
  analyzeButton: {
    backgroundColor: "#2196F3",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 18,
    marginBottom: 30,
    elevation: 3,
  },
  analyzeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  statusCard: {
    backgroundColor: "#E8F5E9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: "center",
  },
  resultCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
  },
  resultLeft: {
    flex: 1,
  },
  resultParameter: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  resultValue: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
  resultBadge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  tipCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    alignItems: "flex-start",
    elevation: 1,
  },
  tipIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  tipText: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
    lineHeight: 18,
  },
  resetButton: {
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginTop: 16,
    marginBottom: 30,
  },
  resetButtonText: {
    color: "#2196F3",
    fontSize: 14,
    fontWeight: "bold",
  },
});
