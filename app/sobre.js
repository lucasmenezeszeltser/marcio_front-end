import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Linking,
  TouchableOpacity
} from 'react-native';
import { useTheme } from './_layout';
import { Ionicons } from '@expo/vector-icons';

export default function Sobre() {
  const { isDark } = useTheme();
  const styles = getStyles(isDark);

  const tecnologias = [
    { nome: 'React Native', desc: 'Framework para desenvolvimento mobile' },
    { nome: 'Expo', desc: 'Plataforma para desenvolvimento React Native' },
    { nome: 'Expo Router', desc: 'Roteamento para navegação entre telas' },
    { nome: 'JavaScript', desc: 'Linguagem de programação principal' },
    { nome: 'AsyncStorage', desc: 'Armazenamento local persistente' },
    { nome: 'Vector Icons', desc: 'Biblioteca de ícones' }
  ];

  const funcionalidades = [
    'Navegação entre telas com Expo Router',
    'Tema dark/light persistente',
    'Design responsivo e moderno',
    'Animações e transições suaves',
    'Links clicáveis para contato',
    'Layout adaptável para iOS e Android'
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.title}>📱 Sobre este App</Text>
          <Text style={styles.description}>
            Este aplicativo foi desenvolvido como portfólio interativo para demonstrar 
            minhas habilidades em desenvolvimento mobile com React Native e Expo.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🛠 Tecnologias Utilizadas</Text>
          <View style={styles.techGrid}>
            {tecnologias.map((tech, index) => (
              <View key={index} style={styles.techCard}>
                <Text style={styles.techName}>{tech.nome}</Text>
                <Text style={styles.techDesc}>{tech.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 Funcionalidades Implementadas</Text>
          {funcionalidades.map((func, index) => (
            <View key={index} style={styles.funcItem}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
              <Text style={styles.funcText}>{func}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎮 Funcionalidade Extra</Text>
          <Text style={styles.description}>
            Implementei um <Text style={styles.highlight}>sistema de tema dinâmico</Text> que persiste 
            entre sessões e se adapta automaticamente ao tema do sistema. Além disso, 
            <Text style={styles.highlight}> animações de entrada</Text> e 
            <Text style={styles.highlight}> design system consistente</Text> proporcionam 
            uma experiência de usuário premium.
          </Text>
          
          <View style={styles.extraFeature}>
            <Ionicons name="color-palette" size={32} color="#8b5cf6" />
            <Text style={styles.extraFeatureText}>
              Tema Dark/Light com persistência local
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔗 Código Fonte</Text>
          <TouchableOpacity 
            style={styles.githubButton}
            onPress={() => Linking.openURL('https://github.com/lucaszeltser')}
          >
            <Ionicons name="logo-github" size={24} color="#ffffff" />
            <Text style={styles.githubButtonText}>Ver no GitHub</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (isDark) => StyleSheet.create({
  container: { flex: 1, backgroundColor: isDark ? "#0f172a" : "#f8fafc" },
  scrollView: { flex: 1, padding: 20 },
  section: {
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    padding: 22,
    borderRadius: 18,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: isDark ? 0.15 : 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: isDark ? "#334155" : "#f1f5f9"
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: isDark ? "#cbd5e1" : "#475569",
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 16,
  },
  techGrid: {
    gap: 12,
  },
  techCard: {
    backgroundColor: isDark ? "#334155" : "#f8fafc",
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#6366f1',
  },
  techName: {
    fontSize: 16,
    fontWeight: '700',
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 4,
  },
  techDesc: {
    fontSize: 14,
    color: isDark ? "#94a3b8" : "#64748b",
  },
  funcItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? "#334155" : "#f1f5f9",
  },
  funcText: {
    fontSize: 15,
    color: isDark ? "#cbd5e1" : "#475569",
    flex: 1,
  },
  highlight: {
    color: '#6366f1',
    fontWeight: '700',
  },
  extraFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: isDark ? "#334155" : "#f8fafc",
    padding: 20,
    borderRadius: 12,
    marginTop: 16,
  },
  extraFeatureText: {
    fontSize: 16,
    fontWeight: '600',
    color: isDark ? "#e2e8f0" : "#475569",
    flex: 1,
  },
  githubButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#333333',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  githubButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});