import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView,
  AccessibilityInfo
} from 'react-native';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';

export default function AjustesAccesibilidadScreen() {
  const [fontSize, setFontSize] = useState(18);
  const [asistenteActivo, setAsistenteActivo] = useState(false);
  const [volumen, setVolumen] = useState(80);
  const [velocidad, setVelocidad] = useState(1.5);
  const [apariencia, setApariencia] = useState('default'); 
  const changeFontSize = (incremento: number) => {
    setFontSize(prev => {
        const nuevoTamaño = Math.min(Math.max(prev + incremento, 14), 32);
        let nivelText = "Mediano";
        if (nuevoTamaño <= 14) nivelText = "Pequeño";
        if (nuevoTamaño >= 26) nivelText = "Muy grande";
        else if (nuevoTamaño > 18) nivelText = "Grande";
        AccessibilityInfo.announceForAccessibility(`Tamaño de letra modificado a: ${nivelText}`);
        return nuevoTamaño;
    });
};
  const ajustarVolumen = (incremento: number) => {
    setVolumen(prev => {
      const nuevo = Math.min(Math.max(prev + incremento, 0), 100);
      AccessibilityInfo.announceForAccessibility(`Volumen del asistente: ${nuevo}%`);
      return nuevo;
    });
  };

  const ajustarVelocidad = (incremento: number) => {
    setVelocidad(prev => {
      const nuevo = Math.min(Math.max(prev + incremento, 0.5), 3.0);
      const formateado = parseFloat(nuevo.toFixed(1));
      AccessibilityInfo.announceForAccessibility(`Velocidad del asistente: equis ${formateado}`);
      return formateado;
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.section} accessible={false}>
          <Text style={styles.sectionTitle} accessible={true} aria-level={2} accessibilityRole="header">
            Activar asistente de voz
          </Text>
          <TouchableOpacity 
            style={[styles.btnActivar, asistenteActivo && styles.btnActivarEncendido]}
            accessibilityRole="checkbox"
            accessibilityLabel="Asistente de voz"
            accessibilityState={{ checked: asistenteActivo }}
            onPress={() => {
              const nuevoEstado = !asistenteActivo;
              setAsistenteActivo(nuevoEstado);
              AccessibilityInfo.announceForAccessibility(
                nuevoEstado ? "Asistente de voz activado" : "Asistente de voz desactivado"
              );
            }}
          >
            <Text style={styles.btnActivarText}>
              {asistenteActivo ? "DESACTIVAR" : "ACTIVAR"}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessible={true} aria-level={2} accessibilityRole="header">
            Ajustar volumen del asistente
          </Text>
          <View 
            style={styles.controlRow}
            accessible={true}
            accessibilityRole="adjustable"
            accessibilityLabel="Volumen del asistente"
            accessibilityValue={{ text: `${volumen}%` }}
            accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
            onAccessibilityAction={(event) => {
              if (event.nativeEvent.actionName === 'increment') ajustarVolumen(10);
              if (event.nativeEvent.actionName === 'decrement') ajustarVolumen(-10);
            }}
          >
            <TouchableOpacity 
              style={styles.btnControl} 
              accessibilityLabel="Disminuir volumen"
              onPress={() => ajustarVolumen(-10)}
            >
              <MaterialIcons name="remove" size={24} color="black" />
            </TouchableOpacity>
            
            <View style={styles.valueContainer}>
              <Text style={styles.valueText}>{volumen}%</Text>
            </View>

            <TouchableOpacity 
              style={styles.btnControl} 
              accessibilityLabel="Aumentar volumen"
              onPress={() => ajustarVolumen(10)}
            >
              <MaterialIcons name="add" size={24} color="black" />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessible={true} aria-level={2} accessibilityRole="header">
            Ajustar velocidad del asistente
          </Text>
          <View 
            style={styles.controlRow}
            accessible={true}
            accessibilityRole="adjustable"
            accessibilityLabel="Velocidad de lectura del asistente"
            accessibilityValue={{ text: `x ${velocidad}` }}
            accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
            onAccessibilityAction={(event) => {
              if (event.nativeEvent.actionName === 'increment') ajustarVelocidad(0.1);
              if (event.nativeEvent.actionName === 'decrement') ajustarVelocidad(-0.1);
            }}
          >
            <TouchableOpacity 
              style={styles.btnControl} 
              accessibilityLabel="Disminuir velocidad"
              onPress={() => ajustarVelocidad(-0.1)}
            >
              <MaterialIcons name="remove" size={24} color="black" />
            </TouchableOpacity>
            
            <View style={styles.valueContainer}>
              <Text style={styles.valueText}>x {velocidad}</Text>
            </View>

            <TouchableOpacity 
              style={styles.btnControl} 
              accessibilityLabel="Aumentar velocidad"
              onPress={() => ajustarVelocidad(0.1)}
            >
              <MaterialIcons name="add" size={24} color="black" />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.section}>
            <Text style={styles.sectionTitle} accessible={true} aria-level={2} accessibilityRole="header">
                Modificar tamaño de letra
            </Text>
            <View style={styles.controlRow}
                accessible={true}
                accessibilityRole="adjustable"
                accessibilityLabel="Escala del tamaño del texto de la aplicación"
                accessibilityValue={{ 
                text: fontSize <= 14 ? "Pequeño" : fontSize >= 26 ? "Muy grande" : fontSize > 18 ? "Grande" : "Mediano" 
                }}
                accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
                onAccessibilityAction={(event) => {
                if (event.nativeEvent.actionName === 'increment') changeFontSize(4);
                if (event.nativeEvent.actionName === 'decrement') changeFontSize(-4);
                }}>
                <TouchableOpacity 
                style={styles.btnControl} 
                accessibilityLabel="Disminuir tamaño de texto"
                onPress={() => changeFontSize(-4)}
                >
                <MaterialIcons name="remove" size={24} color="black" />
                </TouchableOpacity>
                <View style={styles.valueContainer}>
                <Text style={[styles.valueText, { fontSize: fontSize }]}>
                    Ejemplo
                </Text>
                </View>
                <TouchableOpacity 
                style={styles.btnControl} 
                accessibilityLabel="Aumentar tamaño de texto"
                onPress={() => changeFontSize(4)}
                >
                <MaterialIcons name="add" size={24} color="black" />
                </TouchableOpacity>
            </View>
        </View>
        <View style={styles.section} accessible={false}>
          <Text style={styles.sectionTitle} accessible={true} aria-level={2} accessibilityRole="header">
            Elegir apariencia
          </Text>
          
          <View style={styles.themeRow}>
            <TouchableOpacity 
              style={[styles.themeCard, apariencia === 'oscuro' && styles.themeCardActive]}
              accessibilityRole="radio"
              accessibilityLabel="Tema Oscuro"
              accessibilityState={{ selected: apariencia === 'oscuro' }}
              onPress={() => {
                setApariencia('oscuro');
                AccessibilityInfo.announceForAccessibility("Tema oscuro seleccionado");
              }}
            >
              <MaterialIcons name="image" size={48} color={apariencia === 'oscuro' ? '#008744' : 'black'} />
              <Text style={styles.themeText}>Oscuro</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.themeCard, apariencia === 'claro' && styles.themeCardActive]}
              accessibilityRole="radio"
              accessibilityLabel="Tema Claro"
              accessibilityState={{ selected: apariencia === 'claro' }}
              onPress={() => {
                setApariencia('claro');
                AccessibilityInfo.announceForAccessibility("Tema claro seleccionado");
              }}
            >
              <MaterialIcons name="image" size={48} color={apariencia === 'claro' ? '#008744' : 'black'} />
              <Text style={styles.themeText}>Claro</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.themeCard, apariencia === 'default' && styles.themeCardActive]}
              accessibilityRole="radio"
              accessibilityLabel="Tema por defecto del sistema"
              accessibilityState={{ selected: apariencia === 'default' }}
              onPress={() => {
                setApariencia('default');
                AccessibilityInfo.announceForAccessibility("Tema por defecto seleccionado");
              }}
            >
              <MaterialIcons name="image" size={48} color={apariencia === 'default' ? '#008744' : 'black'} />
              <Text style={styles.themeText}>Default</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  scrollContainer: { padding: 24, alignItems: 'center' },
  section: { width: '100%', marginBottom: 32, alignItems: 'center' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#000', marginBottom: 14, textAlign: 'center' },
  btnActivar: {
    backgroundColor: '#438E55', 
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 8,
    width: '60%',
    alignItems: 'center',
  },
  btnActivarEncendido: { backgroundColor: '#990035' }, 
  btnActivarText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  controlRow: { flexDirection: 'row', width: '100%', height: 48, alignItems: 'center' },
  btnControl: { 
    width: 48, 
    height: '100%', 
    borderWidth: 1, 
    borderColor: '#000', 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#FFF' 
  },
  valueContainer: { 
    flex: 1, 
    height: '100%', 
    backgroundColor: '#F5F5F5', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  valueText: { fontSize: 18, color: '#000', fontWeight: '500' },
  themeRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 8 },
  themeCard: { 
    width: '30%', 
    alignItems: 'center', 
    padding: 10, 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#CCC' 
  },
  themeCardActive: { borderColor: '#008744', borderWidth: 2, backgroundColor: '#F0FFF5' },
  themeText: { fontSize: 14, color: '#000', marginTop: 8, fontWeight: '500' }
});