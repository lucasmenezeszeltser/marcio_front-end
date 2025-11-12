import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { useTheme } from './_layout';
import { Ionicons } from '@expo/vector-icons';

const Open = ({ url, children }) => (
  <TouchableOpacity onPress={() => Linking.openURL(url)} style={s.linkBtn}>
    <Text style={s.linkTxt}>🔗 {children}</Text>
  </TouchableOpacity>
);

export default function Projetos() {
  const { isDark } = useTheme();
  const s = getStyles(isDark);

  const projetos = [
    {
      nome: "Portfólio Interativo React Native",
      desc: "Aplicativo mobile de currículo desenvolvido com React Native + Expo, demonstrando habilidades em desenvolvimento mobile.",
      stack: ["React Native", "Expo", "JavaScript", "Expo Router"],
      link: "https://github.com/lucaszeltser",
      icon: "phone-portrait"
    },
    {
      nome: "Sistema de Helpdesk",
      desc: "Solução interna para gerenciamento de chamados técnicos e suporte ao usuário.",
      stack: ["JavaScript", "HTML/CSS", "Node.js", "MySQL"],
      link: "https://github.com/lucaszeltser",
      icon: "help-buoy"
    },
    {
      nome: "Automação de Processos",
      desc: "Scripts e ferramentas para automação de tarefas repetitivas em ambiente corporativo.",
      stack: ["Python", "Excel", "Automação", "Shell Script"],
      link: "https://github.com/lucaszeltser",
      icon: "settings"
    }
  ];

  const projetosFuturos = [
    {
      nome: "App de Gestão de Tarefas",
      desc: "Aplicativo para organização pessoal e profissional",
      status: "Planejamento"
    },
    {
      nome: "Plataforma de Cursos Online",
      desc: "Sistema E-learning com foco em tecnologia",
      status: "Ideação"
    },
    {
      nome: "API REST para Gestão",
      desc: "Backend para sistemas corporativos",
      status: "Em breve"
    }
  ];

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.title}>🚀 Projetos</Text>

        <View style={s.section}>
          <Text style={s.sectionTitle}>💻 Projetos Desenvolvidos</Text>
          {projetos.map((p, i) => (
            <View key={i} style={s.card}>
              <View style={s.cardHeader}>
                <Ionicons name={p.icon} size={28} color="#8b5cf6" />
                <View style={s.projectInfo}>
                  <Text style={s.proj}>{p.nome}</Text>
                  <Text style={s.desc}>{p.desc}</Text>
                </View>
              </View>

              <View style={s.techSection}>
                <Text style={s.subTitle}>Tecnologias:</Text>
                <View style={s.chips}>
                  {p.stack.map((t, j) => (
                    <View key={j} style={s.chip}>
                      <Text style={s.chipTxt}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <TouchableOpacity 
                style={s.linkBtn}
                onPress={() => Linking.openURL(p.link)}
              >
                <Ionicons name="logo-github" size={20} color="#ffffff" />
                <Text style={s.linkTxt}> Ver Código</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>🔮 Próximos Projetos</Text>
          {projetosFuturos.map((p, i) => (
            <View key={i} style={s.futureCard}>
              <View style={s.futureCardHeader}>
                <Text style={s.futureProj}>{p.nome}</Text>
                <View style={s.statusBadge}>
                  <Text style={s.statusText}>{p.status}</Text>
                </View>
              </View>
              <Text style={s.futureDesc}>{p.desc}</Text>
            </View>
          ))}
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>🎯 Metas de Desenvolvimento</Text>
          <View style={s.metasList}>
            <View style={s.metaItem}>
              <Ionicons name="rocket" size={20} color="#f59e0b" />
              <Text style={s.metaText}>Dominar React Native e Expo</Text>
            </View>
            <View style={s.metaItem}>
              <Ionicons name="server" size={20} color="#06b6d4" />
              <Text style={s.metaText}>Aprofundar conhecimentos em Back-end</Text>
            </View>
            <View style={s.metaItem}>
              <Ionicons name="cloud" size={20} color="#8b5cf6" />
              <Text style={s.metaText}>Aprender Cloud Computing (AWS/Azure)</Text>
            </View>
            <View style={s.metaItem}>
              <Ionicons name="git-branch" size={20} color="#10b981" />
              <Text style={s.metaText}>Contribuir para projetos Open Source</Text>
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
    padding: 22,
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
    marginBottom: 18,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    marginBottom: 14,
  },
  projectInfo: {
    flex: 1,
  },
  proj: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 6 
  },
  desc: { 
    fontSize: 14, 
    color: isDark ? "#cbd5e1" : "#475569", 
    lineHeight: 20 
  },
  techSection: {
    marginBottom: 16,
  },
  subTitle: { 
    fontSize: 15, 
    fontWeight: "700", 
    color: isDark ? "#f1f5f9" : "#0f172a", 
    marginBottom: 10 
  },
  chips: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    gap: 8 
  },
  chip: { 
    backgroundColor: isDark ? "#6366f1" : "#6366f1", 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 14 
  },
  chipTxt: { 
    color: "#fff", 
    fontWeight: "600", 
    fontSize: 12 
  },
  linkBtn: { 
    backgroundColor: "#333333", 
    paddingVertical: 12, 
    borderRadius: 10, 
    alignItems: "center",
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8
  },
  linkTxt: { 
    color: "#fff", 
    fontWeight: "700",
    fontSize: 15
  },
  futureCard: {
    backgroundColor: isDark ? "#334155" : "#f1f5f9",
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  futureCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  futureProj: {
    fontSize: 16,
    fontWeight: '700',
    color: isDark ? "#f1f5f9" : "#0f172a",
    flex: 1,
  },
  statusBadge: {
    backgroundColor: '#f59e0b',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  futureDesc: {
    fontSize: 14,
    color: isDark ? "#94a3b8" : "#64748b",
    lineHeight: 20,
  },
  metasList: {
    gap: 14,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  metaText: {
    fontSize: 15,
    color: isDark ? "#cbd5e1" : "#475569",
    fontWeight: '500',
    flex: 1,
  },
});