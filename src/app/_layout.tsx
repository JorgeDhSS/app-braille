import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import React, { useState, useRef } from 'react';
import { AccessibilityInfo, TouchableOpacity, useColorScheme, View, findNodeHandle } from 'react-native';
import { 
  StyleSheet, 
  Text
} from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import PopUpDelete from '../components/ui/pop-up';

export default function TabLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewInstructions, setViewInstructions] = useState(true);
  const [popUpDelete, setPopUpDelete] = useState(false);
  const botonMenuRef = useRef<TouchableOpacity>(null);
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const handleDelete = () => {
    setPopUpDelete(false);
    AccessibilityInfo.announceForAccessibility("La fotografía ha sido eliminada con éxito.");
  };
  const obtenerTituloPantalla = () => 
  {
    if (segments.length === 0) {
      return 'Escaneo y selección';
    }
    switch (segments[0]) {
      case 'my-sheets':
        return 'Mis Piezas';
      case 'search-sheets':
        return 'Buscar Piezas';
      case 'settings':
        return 'Configuración';
      case 'ally':
        return 'Accesibilidad';
      default:
        return 'Aplicación';
    }
  };
  const navegarA = (route: string, screenName: string) => {
    setMenuOpen(false); 
    router.push(route); 
    setTimeout(() => {
      AccessibilityInfo.announceForAccessibility(`Cargando pantalla: ${screenName}`);
    }, 500);
  };
  const closeInstructions = () => {
    setViewInstructions(false);
    AccessibilityInfo.announceForAccessibility("Instrucciones ocultadas.");
    setTimeout(() => {
      if (botonMenuRef.current) {
        const reactTag = findNodeHandle(botonMenuRef.current);
        if (reactTag) {
          AccessibilityInfo.setAccessibilityFocus(reactTag);
        }
      }
    }, 300);
  };
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {viewInstructions && (
        <View 
          style={styles.instructionBanner}
        >          
          <Text style={styles.instructionText} accessibilityRole="header" aria-level={1}>
            Paso uno: Lee el menú si es tu primera vez usando la app, sino, puedes saltarlo
          </Text>
          <TouchableOpacity 
            accessibilityRole="button" 
            accessibilityLabel="Regresar a la pantalla anterior"
            style={styles.iconButton}
          >
            <MaterialIcons name="arrow-back" size={24} color="black" />
          </TouchableOpacity> 
          <TouchableOpacity 
            accessibilityRole="button" 
            accessibilityLabel="Siguiente paso"
            style={styles.iconButton}
          >
            <MaterialIcons name="arrow-forward" size={24} color="black" />
          </TouchableOpacity>
          <TouchableOpacity 
            accessibilityRole="button" 
            accessibilityLabel="Cerrar instrucciones"
            style={styles.iconButton}
            onPress={closeInstructions}
          >
            <MaterialIcons name="close" size={24} color="black" />
          </TouchableOpacity>
        </View>
      )}
      <View style={styles.headerBar}>
        <TouchableOpacity 
          accessibilityRole="button" 
          accessibilityLabel={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          accessibilityState={{ expanded: menuOpen }}
          onPress={() => setMenuOpen(!menuOpen)}
          style={styles.iconButton}
        >
          <MaterialIcons name="menu" size={28} color="black" />
        </TouchableOpacity>
        <Text 
          style={styles.headerTitle} 
          accessible={true} 
          accessibilityRole="header"
          aria-level={2}
        >
          {obtenerTituloPantalla()}
        </Text>
        <TouchableOpacity 
          accessibilityRole="button" 
          accessibilityLabel="Cambiar vista o galería de imágenes"
          style={styles.iconButton}
          onPress={() => setPopUpDelete(true)}
        >
          <MaterialIcons name="collections" size={28} color="black" />
        </TouchableOpacity>
      </View>
      <Slot />
      {menuOpen && (
        <View 
          style={styles.menuDrawer}
          accessible={false} // Evitamos que fatigue al lector leer el contenedor completo de golpe
        >
          <TouchableOpacity 
            style={[styles.menuItem, styles.menuItemActive]} 
            accessibilityRole="link"
            accessibilityLabel="Ir al inicio"
            accessibilityState={{ selected: true }}
            onPress={() => navegarA('/', 'Inicio')}
          >
            <Text style={[styles.menuItemText, styles.menuItemTextActive]}>Inicio</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} accessibilityRole="link" accessibilityLabel="Ir a Ver mis piezas" onPress={() => navegarA('/my-sheets', 'Ver mis piezas')}>
            <Text style={styles.menuItemText}>Ver mis piezas</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} accessibilityRole="link" accessibilityLabel="Ir a Buscar piezas" onPress={() => navegarA('/search-sheets', 'Buscar piezas')}>
            <Text style={styles.menuItemText}>Buscar piezas</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} accessibilityRole="link" accessibilityLabel="Ir a Configuración" onPress={() => navegarA('/settings', 'Configuración')}>
            <Text style={styles.menuItemText}>Configuración</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} accessibilityRole="link" accessibilityLabel="Ir a Accesibilidad" onPress={() => navegarA('/ally', 'Accesibilidad')}>
            <Text style={styles.menuItemText}>Accesibilidad</Text>
          </TouchableOpacity>
        </View>
      )}
      <PopUpDelete 
        visible={popUpDelete}
        onClose={() => setPopUpDelete(false)}
        onBorrar={handleDelete}
      />
    </ThemeProvider>
  );
}
const styles = StyleSheet.create({
  instructionBanner: {
    top:20, 
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    marginTop: 40,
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
  // Barra de título
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    marginTop: 15,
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
  menuDrawer: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '55%',
    height: '90%',
    backgroundColor: '#F5F5F5',
    paddingTop: 16,
    paddingHorizontal: 12,
    borderRightWidth: 1,
    borderRightColor: '#DDD',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  menuItem: {
    paddingVertical: 14,
    paddingHorizontal: 10,
    marginBottom: 8,
    borderRadius: 4,
  },
  menuItemActive: {
    backgroundColor: '#FFF',
  },
  menuItemText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  menuItemTextActive: {
    color: '#008744',
    textDecorationLine: 'underline',
  }
});