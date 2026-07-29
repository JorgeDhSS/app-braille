import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';

export default function AccesibilidadScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        accessible={false} 
      >
        <View style={styles.section}>
          <Text 
            style={styles.subHeader}
            accessible={true}
            accessibilityRole="header"
            aria-level={2}
          >
            Normas implementadas
          </Text>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec tincidunt ipsum scelerisque tortor ultrices, vel tincidunt nunc eleifend. Fusce auctor ac felis quis porta. Phasellus faucibus, ex ultrices ultrices imperdiet, libero sapien eleifend odio, at bibendum nibh odio id mauris.
          </Text>
        </View>
        <View style={styles.section}>
          <Text 
            style={styles.subHeader}
            accessible={true}
            accessibilityRole="header"
            aria-level={2}
          >
            Compatibilidad con tecnologías de asistencia
          </Text>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec tincidunt ipsum scelerisque tortor ultrices, vel tincidunt nunc eleifend. Fusce auctor ac felis quis porta. Phasellus faucibus, ex ultrices ultrices imperdiet, libero sapien eleifend odio, at bibendum nibh odio id mauris.
          </Text>
        </View>
        <View style={styles.section}>
          <Text 
            style={styles.subHeader}
            accessible={true}
            accessibilityRole="header"
            aria-level={2}
          >
            Pruebas de accesibilidad
          </Text>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec tincidunt ipsum scelerisque tortor ultrices, vel tincidunt nunc eleifend. Fusce auctor ac felis quis porta. Phasellus faucibus, ex ultrices ultrices imperdiet, libero sapien eleifend odio, at bibendum nibh odio id mauris.
          </Text>
        </View>
        <View style={styles.section}>
          <Text 
            style={styles.subHeader}
            accessible={true}
            accessibilityRole="header"
            aria-level={2}
          >
            Recomendaciones de uso
          </Text>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec tincidunt ipsum scelerisque tortor ultrices, vel tincidunt nunc eleifend. Fusce auctor ac felis quis porta. Phasellus faucibus, ex ultrices ultrices imperdiet, libero sapien eleifend odio, at bibendum nibh odio id mauris.
          </Text>
        </View>
        <View style={styles.section}>
          <Text 
            style={styles.subHeader}
            accessible={true}
            accessibilityRole="header"
            aria-level={2}
          >
            Quejas y sugerencias
          </Text>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec tincidunt ipsum scelerisque tortor ultrices, vel tincidunt nunc eleifend. Fusce auctor ac felis quis porta. Phasellus faucibus, ex ultrices ultrices imperdiet, libero sapien eleifend odio, at bibendum nibh odio id mauris.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  section: {
    marginBottom: 28,
    alignItems: 'center',
  },
  subHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 26,
  },
  bodyText: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
    lineHeight: 22,
  },
});