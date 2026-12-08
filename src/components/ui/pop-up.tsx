import React from 'react';
import { 
  Modal, 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  SafeAreaView 
} from 'react-native';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';

interface PopUpDeleteProps {
  visible: boolean;
  onClose: () => void;
  onBorrar: () => void;
}

export default function PopUpDelete({ visible, onClose, onBorrar }: PopUpDeleteProps) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose} 
    >
      <View style={styles.overlay}>
        <SafeAreaView 
          style={styles.modalContainer}
        >
          <View style={styles.headerClose}>
            <TouchableOpacity 
              accessibilityRole="button" 
              accessibilityLabel="Cerrar previsualización"
              onPress={onClose}
              style={styles.closeButton}
            >
              <MaterialIcons name="close" size={32} color="black" />
            </TouchableOpacity>
          </View>
          <View style={styles.imageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500' }} // Cambia por tu estado de imagen capturada
              style={styles.scoreImage}
              accessible={true}
              accessibilityRole="image"
              accessibilityLabel="Fotografía capturada de una partitura musical impresa con notas complejas en clave de sol y fa."
            />
          </View>
          <View style={styles.footerActions}>
            <TouchableOpacity 
              accessibilityRole="button" 
              accessibilityLabel="Imagen anterior"
              style={styles.navButton}
            >
              <MaterialIcons name="arrow-back" size={36} color="black" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.deleteButton}
              accessibilityRole="button"
              accessibilityLabel="Borrar esta fotografía permanentemente"
              onPress={onBorrar}
            >
              <Text style={styles.deleteButtonText}>Borrar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              accessibilityRole="button" 
              accessibilityLabel="Siguiente imagen"
              style={styles.navButton}
            >
              <MaterialIcons name="arrow-forward" size={36} color="black" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  headerClose: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  closeButton: {
    padding: 4,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1, 
    backgroundColor: '#EAEAEA',
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  scoreImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  footerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 8,
  },
  navButton: {
    padding: 8,
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#7A1C0E', 
    paddingVertical: 14,
    borderRadius: 12,
    marginHorizontal: 20,
    marginVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});