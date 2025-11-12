import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Linking,
  Animated
} from 'react-native';
import { Link } from 'expo-router';
import { useTheme } from './_layout';
import { Ionicons } from '@expo/vector-icons';

export default function Home() {
  const { isDark } = useTheme();
  const [fadeAnim] = useState(new Animated.Value(0));
  const styles = getStyles(isDark);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const abrirLink = (url) => Linking.openURL(url);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header com Animação */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={42} color="#fff" />
          </View>
          <Text style={styles.name}>Lucas Menezes Zeltser</Text>
          <Text style={styles.title}>Analista de Suporte Técnico & TI</Text>
          <View style={styles.location}>
            <Ionicons name="location" size={16} color={isDark ? "#94a3b8" : "#64748b"} />
            <Text style={styles.locationText}>Recife, PE - Brasil</Text>
          </View>
        </Animated.View>

        {/* Card de Resumo */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>👋 Sobre Mim</Text>
          <Text style={styles.cardText}>
            Profissional de TI com experiência em suporte técnico, helpdesk e manutenção de equipamentos. 
            Atualmente cursando Sistemas para Internet na UNICAP, com foco em desenvolvimento e soluções tecnológicas.
          </Text>
        </View>

        {/* Menu de Navegação em Grid */}
        <View style={styles.menuGrid}>
          <Link href="/sobre" asChild>
            <TouchableOpacity style={styles.menuCard}>
              <Ionicons name="phone-portrait" size={28} color="#8b5cf6" />
              <Text style={styles.menuText}>Sobre o App</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/experiencia-academica" asChild>
            <TouchableOpacity style={styles.menuCard}>
              <Ionicons name="school" size={28} color="#06b6d4" />
              <Text style={styles.menuText}>Formação</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/experiencia-profissional" asChild>
            <TouchableOpacity style={styles.menuCard}>
              <Ionicons name="briefcase" size={28} color="#10b981" />
              <Text style={styles.menuText}>Experiência</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/projetos" asChild>
            <TouchableOpacity style={styles.menuCard}>
              <Ionicons name="rocket" size={28} color="#f59e0b" />
              <Text style={styles.menuText}>Projetos</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Seção de Contato */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📞 Contato</Text>
          <View style={styles.contactList}>
            <TouchableOpacity onPress={() => abrirLink('mailto:Lucaszeltserdev@hotmail.com')} style={styles.contactItem}>
              <Ionicons name="mail" size={22} color="#8b5cf6" />
              <Text style={styles.contactText}>Lucaszeltserdev@hotmail.com</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => abrirLink('https://wa.me/558199711117')} style={styles.contactItem}>
              <Ionicons name="logo-whatsapp" size={22} color="#10b981" />
              <Text style={styles.contactText}>(81) 9 9971-1117</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => abrirLink('https://www.linkedin.com/in/lucaszeltserdev/')} style={styles.contactItem}>
              <Ionicons name="logo-linkedin" size={22} color="#0ea5e9" />
              <Text style={styles.contactText}>LinkedIn</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Habilidades Técnicas */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💻 Habilidades Técnicas</Text>
          <View style={styles.skillsGrid}>
            {[
              'Suporte Técnico', 'Helpdesk', 'Manutenção Hardware', 
              'Redes de Computadores', 'HTML/CSS/JS', 'Node.js',
              'Active Directory', 'Windows/Linux', 'Office 365'
            ].map((skill, index) => (
              <View key={index} style={styles.skillChip}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Habilidades Comportamentais */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🌟 Habilidades Pessoais</Text>
          <View style={styles.skillsGrid}>
            {[
              'Comunicação', 'Trabalho em Equipe', 'Proatividade',
              'Resolução de Problemas', 'Multitarefas', 'Adaptabilidade'
            ].map((skill, index) => (
              <View key={index} style={[styles.skillChip, styles.softSkillChip]}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (isDark) => StyleSheet.create({
  container: { flex: 1, backgroundColor: isDark ? "#0f172a" : "#f8fafc" },
  scrollContainer: { flexGrow: 1, padding: 20, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 32, marginTop: 20 },
  avatarContainer: {
    width: 110, height: 110, borderRadius: 55, 
    backgroundColor: '#6366f1',
    justifyContent: 'center', alignItems: 'center', 
    marginBottom: 20,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  name: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: isDark ? "#f1f5f9" : "#0f172a", 
    marginBottom: 6,
    textAlign: 'center'
  },
  title: { 
    fontSize: 16, 
    color: isDark ? "#94a3b8" : "#64748b", 
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 22,
    fontWeight: '600'
  },
  location: { 
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 6
  },
  locationText: { 
    fontSize: 14, 
    color: isDark ? "#94a3b8" : "#64748b",
    fontWeight: '500'
  },
  card: {
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    padding: 22,
    borderRadius: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: isDark ? 0.15 : 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: isDark ? "#334155" : "#f1f5f9"
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: isDark ? "#f1f5f9" : "#0f172a", 
    marginBottom: 14 
  },
  cardText: { 
    fontSize: 15, 
    lineHeight: 22, 
    color: isDark ? "#cbd5e1" : "#475569",
    textAlign: 'justify'
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginBottom: 18
  },
  menuCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    padding: 22,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: isDark ? 0.15 : 0.08,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: isDark ? "#334155" : "#f1f5f9"
  },
  menuText: { 
    marginTop: 10,
    fontSize: 14, 
    fontWeight: '600', 
    color: isDark ? "#e2e8f0" : "#475569",
    textAlign: 'center'
  },
  contactList: { gap: 14 },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 8
  },
  contactText: {
    fontSize: 15,
    color: isDark ? "#cbd5e1" : "#475569",
    fontWeight: '500',
    flex: 1
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  skillChip: {
    backgroundColor: isDark ? "#6366f1" : "#6366f1",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  softSkillChip: {
    backgroundColor: isDark ? "#10b981" : "#10b981",
  },
  skillText: {
    fontSize: 12,
    fontWeight: '600',
    color: "#ffffff"
  }
});