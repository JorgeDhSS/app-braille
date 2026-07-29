import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView, 
  ImageBackground, 
  AccessibilityInfo
} from 'react-native';


export default function App() {
  const [isExporting, setIsExporting] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState("");
  const endHandler = () => {
    setIsExporting(true);
    AccessibilityInfo.announceForAccessibility("Proceso finalizado. Ahora elige el formato a exportar.");
  };
  const exportHandler = (formato: string) => {
    const texto = `Partitura descargada en formato ${formato}`;
    setDownloadMessage(texto);
    AccessibilityInfo.announceForAccessibility(texto);
    setTimeout(() => setDownloadMessage(""), 5000);
  };
  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.contentContainer}>
          <ImageBackground 
            source={{ uri: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500' }} 
            style={styles.cameraPreview}
            accessible={true}
            accessibilityRole="image"
            accessibilityLabel="Vista previa de la cámara mostrando una partitura musical sobre un teclado de computadora. Aquí se va a escanear la partitura."
          >
          </ImageBackground>
        </View>
        {downloadMessage !== "" && (
          <View 
            style={styles.toastContainer}
            accessible={true}
            accessibilityRole="alert"
          >
            <Text style={styles.toastText}>{downloadMessage}</Text>
          </View>
        )}
        <View style={styles.footerContainer}>
          {!isExporting ? (
            <View>
              <View style={styles.rowButtons}>
                <TouchableOpacity style={styles.greenButtonHalf} accessibilityRole="button" accessibilityLabel="Importar de galería">
                  <Text style={styles.buttonText}>Importar de galería</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.greenButtonHalf} accessibilityRole="button" accessibilityLabel="Tomar foto">
                  <Text style={styles.buttonText}>Tomar foto</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity 
                style={styles.greenButtonFull} 
                accessibilityRole="button"
                accessibilityLabel="Finalizar y exportar"
                onPress={endHandler}
              >
                <Text style={styles.buttonText}>Finalizar</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text 
                style={styles.exportLabel} 
                accessible={true} 
                accessibilityRole="header"
                aria-level={2}
              >
                Elige el formato a exportar
              </Text>

              <View style={styles.rowButtons}>
                <TouchableOpacity 
                  style={styles.greenButtonHalf} 
                  onPress={() => exportHandler("Braille")}
                  accessibilityRole="button"
                  accessibilityLabel="Exportar como formato Braille"
                >
                  <Text style={styles.buttonText}>Braille</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.greenButtonHalf} 
                  onPress={() => exportHandler("MusicXML")}
                  accessibilityRole="button"
                  accessibilityLabel="Exportar como formato Music XML"
                >
                  <Text style={styles.buttonText}>MusicXML</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={styles.greenButtonFull} 
                onPress={() => exportHandler("MIDI")}
                accessibilityRole="button"
                accessibilityLabel="Exportar como formato MIDI"
              >
                <Text style={styles.buttonText}>MIDI</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  instructionBanner: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    padding: 10,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    paddingHorizontal: 8,
    textAlign: 'left',
  },
  iconButton: {
    padding: 6,
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  contentContainer: {
    flex: 1,
    position: 'relative',
  },
  cameraPreview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 20,
  },
  shutterButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFF',
    borderWidth: 4,
    borderColor: '#CCC',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  footerContainer: {
    padding: 16,
    backgroundColor: '#FFF',
  },
  rowButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  greenButtonHalf: {
    width: '48%',
    backgroundColor: '#008744',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greenButtonFull: {
    width: '100%',
    backgroundColor: '#008744',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  toastContainer: {
    position: 'absolute',
    width: '100%',
    top: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#CCC'
  },
  toastText: { color: '#000', fontSize: 16, fontWeight: '500', textAlign: 'center' },
  exportLabel: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#000' }
});