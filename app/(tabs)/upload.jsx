import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { extractTextFromImage, parseCBCValues } from '../../utils/ocrService';
import { uploadImageToSupabase, saveReportToFirebase } from '../../utils/reportService';
import { generateCBCSummary } from '../../utils/cbcAnalysis';
import { router } from 'expo-router';

export default function UploadScreen() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [ocrProgress, setOcrProgress] = useState(0);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'We need camera roll permission');
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
        setExtractedData(null);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
        setExtractedData(null);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const handleExtractOCR = async () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }

    setLoading(true);
    try {
      // Extract text from image using Tesseract
      const extractedText = await extractTextFromImage(selectedImage);

      // Parse CBC values
      const cbcValues = parseCBCValues(extractedText);

      // If no values found, ask user to enter manually
      if (Object.keys(cbcValues).length === 0) {
        Alert.alert(
          'No Values Found',
          'Could not auto-extract values. Please enter them manually.'
        );
        setExtractedData({
          extractedText,
          cbcValues: {},
          analysis: null,
          manualEntry: true,
        });
      } else {
        // Generate analysis
        const analysis = generateCBCSummary(cbcValues);

        setExtractedData({
          extractedText,
          cbcValues,
          analysis,
          manualEntry: false,
        });

        Alert.alert('Success', 'Text extracted successfully!');
      }
    } catch (error) {
      Alert.alert('OCR Error', error.message || 'Failed to extract text');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveReport = async () => {
    if (!extractedData) {
      Alert.alert('Error', 'Please extract data first');
      return;
    }

    setLoading(true);
    try {
      // TODO: Get real userId from Firebase Auth (Step 3)
      const userId = 'test-user-id';

      // Upload image to Supabase
      const { imageUrl, imagePath } = await uploadImageToSupabase(
        selectedImage,
        userId,
        `cbc-report-${Date.now()}.jpg`
      );

      // Save to Firebase Firestore
      const reportId = await saveReportToFirebase(userId, {
        imageUrl,
        imagePath,
        extractedText: extractedData.extractedText,
        cbcValues: extractedData.cbcValues,
        analysis: extractedData.analysis,
      });

      Alert.alert('Success', 'Report saved successfully!');

      // Reset
      setSelectedImage(null);
      setExtractedData(null);
      router.push('/(tabs)/cbcAnalysis');
    } catch (error) {
      Alert.alert('Save Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Image Preview */}
      {selectedImage && (
        <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
      )}

      {!extractedData && (
        <>
          <Text style={styles.title}>📤 Upload Lab Report</Text>
          <Text style={styles.subtitle}>
            Take a photo or choose from gallery
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={takePhoto}
            disabled={loading}
          >
            <Text style={styles.buttonIcon}>📷</Text>
            <Text style={styles.buttonText}>Take Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={pickImage}
            disabled={loading}
          >
            <Text style={styles.buttonIcon}>📁</Text>
            <Text style={styles.buttonText}>Choose from Gallery</Text>
          </TouchableOpacity>

          {selectedImage && (
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#4CAF50' }]}
              onPress={handleExtractOCR}
              disabled={loading}
            >
              {loading ? (
                <>
                  <ActivityIndicator color="#fff" size="small" />
                  <Text style={styles.buttonText}>
                    Extracting... {ocrProgress}%
                  </Text>
                </>
              ) : (
                <>
                  <Text style={styles.buttonIcon}>🔍</Text>
                  <Text style={styles.buttonText}>Extract with OCR</Text>
                </>
              )}
            </TouchableOpacity>
          )}
        </>
      )}

      {extractedData && (
        <>
          <Text style={styles.title}>✅ Data Extracted</Text>

          {extractedData.manualEntry ? (
            <View style={styles.warningCard}>
              <Text style={styles.warningText}>
                ⚠️ Could not auto-extract values. Please review and enter any
                missing values manually in the CBC Analysis tab.
              </Text>
            </View>
          ) : (
            <View style={styles.dataCard}>
              <Text style={styles.dataTitle}>Extracted CBC Values:</Text>
              {Object.entries(extractedData.cbcValues).map(([key, value]) => (
                <Text key={key} style={styles.dataItem}>
                  {key.toUpperCase()}: {value}
                </Text>
              ))}
            </View>
          )}

          {extractedData.analysis && (
            <View style={styles.dataCard}>
              <Text style={styles.dataTitle}>Status:</Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color:
                    extractedData.analysis.overallStatus === 'HEALTHY'
                      ? '#1B5E20'
                      : '#E65100',
                }}
              >
                {extractedData.analysis.overallStatus === 'HEALTHY'
                  ? '✅ All Normal'
                  : '⚠️ Needs Attention'}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#FF9800' }]}
            onPress={() => {
              setSelectedImage(null);
              setExtractedData(null);
            }}
            disabled={loading}
          >
            <Text style={styles.buttonText}>← Upload Another</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#2196F3' }]}
            onPress={handleSaveReport}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.buttonIcon}>💾</Text>
                <Text style={styles.buttonText}>Save to Firebase</Text>
              </>
            )}
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
    paddingTop: 50,
  },
  imagePreview: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2196F3',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    elevation: 3,
  },
  buttonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dataCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  warningCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  warningText: {
    fontSize: 13,
    color: '#E65100',
    lineHeight: 18,
  },
  dataTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  dataItem: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
    padding: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 6,
  },
});