import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  FlatList, 
  Image,
  SafeAreaView,
  AccessibilityInfo
} from 'react-native';
interface PiezaMusical {
  id: string;
  titulo: string;
  autor: string;
}

export default function MisPiezasScreen() {
  const piezas: PiezaMusical[] = [
    { id: '1', titulo: 'Himno Nacional Mexicano', autor: 'Autor Desconocido' },
    { id: '2', titulo: 'Himno a la alegría', autor: 'Ludwig van Beethoven' },
    { id: '3', titulo: 'Estrellita dónde estás', autor: 'Tradicional' },
  ];
  const [piezaSeleccionada, setPiezaSeleccionada] = useState<string | null>(null);
  const botonesDeshabilitados = piezaSeleccionada === null;
  const [downloadMessage, setDownloadMessage] = useState("");
  const exportHandler = (formato: string) => {
    const texto = `Partitura descargada en formato ${formato}`;
    setDownloadMessage(texto);
    AccessibilityInfo.announceForAccessibility(texto);
    setTimeout(() => setDownloadMessage(""), 5000);
};
  const seleccionarPieza = (id: string, titulo: string) => {
    setPiezaSeleccionada(id);
    AccessibilityInfo.announceForAccessibility(`Pieza seleccionada: ${titulo}. Botones de acción inferiores activados.`);
  };

  const manejarAccionInferior = (accion: string) => {
    const piezaActual = piezas.find(p => p.id === piezaSeleccionada);
    if (piezaActual) {
      AccessibilityInfo.announceForAccessibility(`Ejecutando acción ${accion} para la pieza ${piezaActual.titulo}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
        <View 
            style={styles.instructionBox}
            accessible={true}
            accessibilityRole="summary"
        >
            <Text style={styles.instructionText}>
            {botonesDeshabilitados 
                ? "Selecciona una pieza dando clic sobre ella para habilitar las opciones inferiores." 
                : "Pieza lista para procesar. Elige una acción abajo."
            }
            </Text>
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
        <FlatList
            data={piezas}
            keyExtractor={(item) => item.id}
            numColumns={2} 
            columnWrapperStyle={styles.rowWrapper} 
            contentContainerStyle={styles.scrollContainer}
            renderItem={({ item }) => {
                const estaSeleccionada = piezaSeleccionada === item.id;
                
                return (
                    <TouchableOpacity
                        key={item.id}
                        style={[
                        styles.piezaCard, 
                        estaSeleccionada && styles.piezaCardSeleccionada
                        ]}
                        accessible={true}
                        accessibilityRole="radio"
                        accessibilityLabel={`${item.titulo}, de ${item.autor}`}
                        accessibilityState={{ selected: estaSeleccionada }}
                        onPress={() => seleccionarPieza(item.id, item.titulo)}
                    >
                        <View style={styles.cardContent}>
                            <Image 
                              source={{ uri: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500' }} 
                              style={styles.cardImage}
                              importantForAccessibility="no"
                            />
                            <Text style={[styles.piezaTitulo, estaSeleccionada && styles.textSeleccionado]}>
                                {item.titulo}
                            </Text>
                            <Text style={[styles.piezaAutor, estaSeleccionada && styles.textSeleccionado]}>
                                {item.autor}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            }}
        />
        <View style={styles.footerContainer} >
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
                    style={botonesDeshabilitados ? styles.btnDeshabilitado : styles.greenButtonHalf} 
                    onPress={() => exportHandler("Braille")}
                    accessibilityRole="button"
                    accessibilityLabel="Exportar como formato Braille"
                    disabled={botonesDeshabilitados}
                >
                    <Text style={botonesDeshabilitados ? styles.buttonTextDisabled : styles.buttonText}>Braille</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={botonesDeshabilitados ? styles.btnDeshabilitado : styles.greenButtonHalf} 
                    onPress={() => exportHandler("MusicXML")}
                    accessibilityRole="button"
                    accessibilityLabel="Exportar como formato Music XML"
                    disabled={botonesDeshabilitados}
                >
                    <Text style={botonesDeshabilitados ? styles.buttonTextDisabled : styles.buttonText}>MusicXML</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity 
              style={[styles.greenButtonFull, botonesDeshabilitados && styles.btnDeshabilitadoCompleto]} 
              onPress={() => exportHandler("MIDI")}
              accessibilityRole="button"
              accessibilityLabel="Exportar como formato MIDI"
              disabled={botonesDeshabilitados}
            >
                <Text style={botonesDeshabilitados ? styles.buttonTextDisabled : styles.buttonText}>MIDI</Text>
            </TouchableOpacity>
        </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  instructionBox: {
    backgroundColor: '#F9F9F9',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  instructionText: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 20,
  },
  scrollContainer: {
    padding: 16,
  },
  rowWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12, 
  },
  piezaCard: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingVertical: 20, 
    paddingHorizontal: 12,
    width: '48%', 
  },
  piezaCardSeleccionada: {
    borderColor: '#008744', 
    borderWidth: 2,
    backgroundColor: '#F0FFF5', 
  },
  cardImage: {
    width: '100%',
    height: 80,
    borderRadius: 4,
    backgroundColor: '#EEE',
    resizeMode: 'cover'
  },
  cardContent: {
    justifyContent: 'center',
  },
  piezaTitulo: {
    fontSize: 16, // Reducido un poco para que quepa bien en dos columnas
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 6,
  },
  piezaAutor: {
    fontSize: 13,
    color: '#666',
  },
  textSeleccionado: {
    color: '#008744', 
  },
  footerContainer: {
    padding: 16,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  rowButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  actionButton: {
    width: '48%',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnSeleccionarFull: {
    width: '100%',
    backgroundColor: '#008744', // Verde estándar de tu app
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDeshabilitado: {
    width: '48%',
    backgroundColor: '#BBBBBB', // Gris apagado visual
    opacity: 0.6,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center'
  },
  btnDeshabilitadoCompleto: {
    backgroundColor: '#BBBBBB',
    opacity: 0.6,
  },
  buttonTextDisabled:{
    color: '#000000', 
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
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