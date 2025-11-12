import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from "react-native";
import { useTheme } from './_layout';
import { Ionicons } from '@expo/vector-icons';

export default function ExperienciaAcademica() {
  const { isDark } = useTheme();
  const styles = getStyles(isDark);

  const formacoes = [
    {
      instituicao: "Universidade Católica de Pernambuco - UNICAP",
      curso: "Sistemas para Internet (Graduação)",
      periodo: "Cursando 3º período - Turno: Noite",
      status: "Em andamento",
      icon: "school"
    },
    {
      instituicao: "Faculdade UNINASSAU",
      curso: "Análise e Desenvolvimento de Sistemas",
      periodo: "Concluído em 2024",
      status: "Concluído",
      icon: "trophy"
    }
  ];

  const cursos = [
    { nome: "HTML, CSS e JavaScript", nivel: "Front-End" },
    { nome: "Node.js e React Native", nivel: "Back-End/Mobile" },
    { nome: "Engenharia de Prompt e Excel", nivel: "Intermediário" },
    { nome: "Redes de Computadores", nivel: "Infraestrutura" },
    { nome: "Manutenção de Hardware", nivel: "Técnico" }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>🎓 Formação Acadêmica</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Graduações</Text>
          {formacoes.map((f, i) => (
            <View key={i} style={styles.card}>
              <View style={styles.cardHeader}>
                <Ionicons name={f.icon} size={24} color="#6366f1" />
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{f.status}</Text>
                </View>
              </View>
              <Text style={styles.instituicao}>{f.instituicao}</Text>
              <Text style={styles.curso}>{f.curso}</Text>
              <Text style={styles.periodo}>{f.periodo}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📚 Cursos & Conhecimentos</Text>
          <View style={styles.cursosGrid}>
            {cursos.map((c, i) => (
              <View key={i} style={styles.cursoCard}>
                <Text style={styles.cursoNome}>{c.nome}</Text>
                <Text style={styles.cursoNivel}>{c.nivel}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Objetivos Acadêmicos</Text>
          <View style={styles.objetivosList}>
            <View style={styles.objetivoItem}>
              <Ionicons name="checkmark" size={20} color="#10b981" />
              <Text style={styles.objetivoText}>Concluir graduação em Sistemas para Internet</Text>
            </View>
            <View style={styles.objetivoItem}>
              <Ionicons name="checkmark" size={20} color="#10b981" />
              <Text style={styles.objetivoText}>Especialização em Desenvolvimento Mobile</Text>
            </View>
            <View style={styles.objetivoItem}>
              <Ionicons name="checkmark" size={20} color="#10b981" />
              <Text style={styles.objetivoText}>Certificação em Cloud Computing</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (isDark) => StyleSheet.create({
  container: { flex: 1, backgroundColor: isDark ? "#0f172a" : "#f8fafc" },
  content: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: isDark ? "#f1f5f9" : "#0f172a",
    textAlign: "center",
    marginBottom: 24
  },
  section: { 
    marginBottom: 28,
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    padding: 20,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: isDark ? 0.15 : 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: isDark ? "#334155" : "#f1f5f9"
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: "bold", 
    color: isDark ? "#f1f5f9" : "#0f172a", 
    marginBottom: 18 
  },
  card: {
    backgroundColor: isDark ? "#334155" : "#f8fafc",
    padding: 20,
    borderRadius: 14,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#6366f1',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadge: {
    backgroundColor: '#10b981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  instituicao: { 
    fontSize: 18, 
    fontWeight: "700", 
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 4 
  },
  curso: { 
    fontSize: 16, 
    color: "#6366f1", 
    marginBottom: 4,
    fontWeight: '600'
  },
  periodo: { 
    fontSize: 14, 
    color: isDark ? "#94a3b8" : "#64748b", 
    fontStyle: "italic" 
  },
  cursosGrid: {
    gap: 12,
  },
  cursoCard: {
    backgroundColor: isDark ? "#334155" : "#f1f5f9",
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  cursoNome: {
    fontSize: 16,
    fontWeight: '600',
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 4,
  },
  cursoNivel: {
    fontSize: 14,
    color: isDark ? "#94a3b8" : "#64748b",
    fontWeight: '500',
  },
  objetivosList: {
    gap: 12,
  },
  objetivoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  objetivoText: {
    fontSize: 15,
    color: isDark ? "#cbd5e1" : "#475569",
    flex: 1,
    fontWeight: '500',
  },
});