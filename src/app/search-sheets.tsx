import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  FlatList, 
  TextInput,
  SafeAreaView,
  AccessibilityInfo,
  Dimensions,
  Image,
  ScrollView
} from 'react-native';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
const { width } = Dimensions.get('window');
const ANCHO_TARJETA = width * 0.45;

interface PiezaMusical {
  id: string;
  titulo: string;
  autor: string;
}

export default function BuscarPiezasScreen() {
  const [busqueda, setBusqueda] = useState("");
  const [busquedaRealizada, setBusquedaRealizada] = useState(false);
  const [piezaSeleccionada, setPiezaSeleccionada] = useState<string | null>(null);
  const [downloadMessage, setDownloadMessage] = useState("");

  const coincidencias: PiezaMusical[] = [
    { id: 'c1', titulo: 'Las mañanitas', autor: 'Tradicional' },
    { id: 'c2', titulo: 'Las mañanitas - remix', autor: 'DJ Piano' },
    { id: 'c3', titulo: 'Las mañanitas - Cepillín', autor: 'Cepillín' },
  ];

  const otrasOpciones: PiezaMusical[] = [
    { id: 'o1', titulo: 'Las mañanitas', autor: 'Versión Corta' },
    { id: 'o2', titulo: 'Las mañanitas - remix', autor: 'Bossa Nova' },
    { id: 'o3', titulo: 'Las mañanitas - Cepillín', autor: 'Instrumental' },
  ];
  const ejecutarBusqueda = () => {
    if (busqueda.trim() === "") {
      AccessibilityInfo.announceForAccessibility("Por favor, escribe un nombre o autor para buscar.");
      return;
    }
    setBusquedaRealizada(true);
    AccessibilityInfo.announceForAccessibility(`Búsqueda completada para ${busqueda}. Se encontraron coincidencias y otras opciones abajo.`);
  };

  const seleccionarPieza = (id: string, titulo: string) => {
    setPiezaSeleccionada(id);
    AccessibilityInfo.announceForAccessibility(`Pieza seleccionada: ${titulo}. Menú de exportación habilitado.`);
  };

  const exportHandler = (formato: string) => {
    const texto = `Partitura descargada en formato ${formato}`;
    setDownloadMessage(texto);
    AccessibilityInfo.announceForAccessibility(texto);
    setTimeout(() => setDownloadMessage(""), 5000);
  };

  const botonesDeshabilitados = piezaSeleccionada === null;
  const renderPieza = ({ item }: { item: PiezaMusical }) => {
    const estaSeleccionada = piezaSeleccionada === item.id;
    return (
      <TouchableOpacity
        style={[styles.piezaCard, estaSeleccionada && styles.piezaCardSeleccionada]}
        accessible={true}
        accessibilityRole="radio"
        accessibilityLabel={`${item.titulo}, de ${item.autor}`}
        accessibilityState={{ selected: estaSeleccionada }}
        onPress={() => seleccionarPieza(item.id, item.titulo)}
      >
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500' }} 
          style={styles.cardImage}
          importantForAccessibility="no"
        />
        <Text style={[styles.piezaTitulo, estaSeleccionada && styles.textSeleccionado]} numberOfLines={2}>
          {item.titulo}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {downloadMessage !== "" && (
        <View style={styles.toastContainer} accessible={true} accessibilityRole="alert">
          <Text style={styles.toastText}>{downloadMessage}</Text>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.mainScroll}>
        <View style={styles.searchSection}>
          <Text style={styles.label}>Nombre y/o autor</Text>
          <View style={styles.searchRow}>
            <TextInput 
              style={styles.input}
              placeholder="Value"
              value={busqueda}
              onChangeText={setBusqueda}
              accessibilityLabel="Escribe el nombre de la pieza o el autor"
            />
            <TouchableOpacity 
              style={styles.btnBuscar} 
              onPress={ejecutarBusqueda}
              accessibilityRole="button"
              accessibilityLabel="Buscar piezas musicales"
            >
              <Text style={styles.btnBuscarText}>Buscar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {!busquedaRealizada ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="search" size={80} color="#CCC" />
            <Text style={styles.emptyText}>Ingresa un término y presiona buscar para ver los resultados.</Text>
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle} accessibilityRole="header">Coincidencias</Text>
            <FlatList 
              horizontal
              showsHorizontalScrollIndicator={false}
              data={coincidencias}
              renderItem={renderPieza}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.listPadding}
            />

            <Text style={styles.sectionTitle} accessibilityRole="header">Otras opciones</Text>
            <FlatList 
              horizontal
              showsHorizontalScrollIndicator={false}
              data={otrasOpciones}
              renderItem={renderPieza}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.listPadding}
            />
          </View>
        )}
      </ScrollView>
      <View style={styles.footerContainer}>
        <Text style={styles.exportLabel} accessibilityRole="header" aria-level={2}>
          Elige el formato a exportar
        </Text>
        <View style={styles.rowButtons}>
          <TouchableOpacity 
            style={[styles.greenButtonHalf, botonesDeshabilitados && styles.btnDisabled]} 
            disabled={botonesDeshabilitados}
            onPress={() => exportHandler("Braille")}
          >
            <Text style={botonesDeshabilitados ? styles.btnTextDisabled : styles.btnText}>Braille</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.greenButtonHalf, botonesDeshabilitados && styles.btnDisabled]} 
            disabled={botonesDeshabilitados}
            onPress={() => exportHandler("MusicXML")}
          >
            <Text style={botonesDeshabilitados ? styles.btnTextDisabled : styles.btnText}>MusicXML</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.greenButtonFull, botonesDeshabilitados && styles.btnDisabled]} 
          disabled={botonesDeshabilitados}
          onPress={() => exportHandler("MIDI")}
        >
          <Text style={botonesDeshabilitados ? styles.btnTextDisabled : styles.btnText}>MIDI</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  mainScroll: { paddingBottom: 20 },
  searchSection: { padding: 20 },
  label: { fontSize: 16, marginBottom: 8, color: '#333' },
  searchRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, height: 45, borderWidth: 1, borderColor: '#CCC', borderRadius: 4, paddingHorizontal: 12, marginRight: 10 },
  btnBuscar: { backgroundColor: '#004D26', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  btnBuscarText: { color: '#FFF', fontWeight: 'bold' },
  emptyState: { alignItems: 'center', marginTop: 50, paddingHorizontal: 40 },
  emptyText: { textAlign: 'center', color: '#777', marginTop: 10, fontSize: 16 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 15 },
  listPadding: { paddingHorizontal: 20 },
  piezaCard: {
    width: ANCHO_TARJETA,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 10,
    marginRight: 15,
    marginBottom: 10
  },
  piezaCardSeleccionada: { borderColor: '#008744', borderWidth: 2, backgroundColor: '#F0FFF5' },
  cardImage: { width: '100%', height: 100, borderRadius: 4, marginBottom: 8 },
  piezaTitulo: { fontSize: 14, fontWeight: 'bold', color: '#008744', textAlign: 'center' },
  textSeleccionado: { fontWeight: 'bold' },
  footerContainer: { padding: 16, borderTopWidth: 1, borderTopColor: '#EEE' },
  exportLabel: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  rowButtons: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  greenButtonHalf: { width: '48%', backgroundColor: '#008744', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  greenButtonFull: { width: '100%', backgroundColor: '#008744', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#CCC' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  btnTextDisabled: { color: '#666' },
  toastContainer: { position: 'absolute', top: 10, alignSelf: 'center', width: '90%', backgroundColor: '#FFF', padding: 15, borderRadius: 10, elevation: 10, zIndex: 100, borderWidth: 1},
  toastText: { textAlign: 'center', fontWeight: 'bold' }
});