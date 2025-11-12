import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from "react-native";
import { useTheme } from './_layout';
import { Ionicons } from '@expo/vector-icons';

export default function ExperienciaProfissional() {
  const { isDark } = useTheme();
  const styles = getStyles(isDark);

  const experiencias = [
    {
      empresa: "GRUPO SALTA",
      cargo: "Suporte Técnico em TI",
      periodo: "Julho/2025 – atual",
      local: "Recife/PE",
      tecnologias: ["Helpdesk", "Redes", "Active Directory", "Switches", "Catracas Eletrônicas"],
      responsabilidades: [
        "Suporte técnico aos usuários com foco em agilidade",
        "Manutenção de computadores, redes e infraestrutura",
        "Gestão e organização de chamados",
        "Implementação de catracas eletrônicas e switches",
        "Suporte básico ao Active Directory"
      ],
      icon: "desktop"
    },
    {
      empresa: "KMAIS ASSESSORIA E PRODUÇÕES LTDA",
      cargo: "Suporte Técnico e Marketing",
      periodo: "Junho/2021 a Março/2025",
      local: "Recife/PE",
      tecnologias: ["Helpdesk", "Manutenção", "Marketing Digital", "Produção de Conteúdo"],
      responsabilidades: [
        "Suporte técnico (helpdesk) aos colaboradores",
        "Manutenção de máquinas e equipamentos",
        "Colaboração em ações de marketing digital",
        "Produção de conteúdo e apoio em eventos",
        "Suporte administrativo e operacional"
      ],
      icon: "build"
    },
    {
      empresa: "UNINASSAU RECIFE - GRAÇAS",
      cargo: "Jovem Aprendiz – Suporte de TI",
      periodo: "Fevereiro/2023 a Fevereiro/2024",
      local: "Recife/PE",
      tecnologias: ["Suporte ao Usuário", "Manutenção", "Redes", "Software"],
      responsabilidades: [
        "Suporte técnico aos usuários",
        "Manutenção de computadores e redes",
        "Organização de chamados",
        "Instalação e configuração de softwares",
        "Garantia do funcionamento dos equipamentos"
      ],
      icon: "laptop"
    },
    {
      empresa: "GARRA FORMATURA E EVENTOS LTDA",
      cargo: "Suporte Técnico e Marketing",
      periodo: "Março/2020 a Abril/2022",
      local: "Recife/PE",
      tecnologias: ["Helpdesk", "TI", "Manutenção", "Marketing"],
      responsabilidades: [
        "Suporte helpdesk aos colaboradores",
        "Manutenção preventiva e corretiva",
        "Ações de marketing e conteúdo digital",
        "Suporte operacional e tecnológico"
      ],
      icon: "megaphone"
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>💼 Experiência Profissional</Text>

        {experiencias.map((exp, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.headerLeft}>
                <Ionicons name={exp.icon} size={24} color="#6366f1" />
                <View style={styles.companyInfo}>
                  <Text style={styles.empresa}>{exp.empresa}</Text>
                  <Text style={styles.cargo}>{exp.cargo}</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.metaInfo}>
              <View style={styles.metaItem}>
                <Ionicons name="calendar" size={16} color="#94a3b8" />
                <Text style={styles.metaText}>{exp.periodo}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="location" size={16} color="#94a3b8" />
                <Text style={styles.metaText}>{exp.local}</Text>
              </View>
            </View>

            <View style={styles.techSection}>
              <Text style={styles.sectionLabel}>Tecnologias & Ferramentas:</Text>
              <View style={styles.chips}>
                {exp.tecnologias.map((tech, techIndex) => (
                  <View key={techIndex} style={styles.chip}>
                    <Text style={styles.chipText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.responsibilitiesSection}>
              <Text style={styles.sectionLabel}>Principais Responsabilidades:</Text>
              {exp.responsabilidades.map((resp, respIndex) => (
                <View key={respIndex} style={styles.respItem}>
                  <Ionicons name="checkmark" size={16} color="#10b981" />
                  <Text style={styles.respText}>{resp}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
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
  card: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  companyInfo: {
    flex: 1,
  },
  empresa: { 
    fontSize: 20, 
    fontWeight: "bold", 
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 4 
  },
  cargo: { 
    fontSize: 16, 
    color: "#6366f1", 
    fontWeight: '600'
  },
  metaInfo: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 18,
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: isDark ? "#94a3b8" : "#64748b",
    fontWeight: '500',
  },
  techSection: {
    marginBottom: 18,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: isDark ? "#f1f5f9" : "#0f172a",
    marginBottom: 12,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: isDark ? "#6366f1" : "#6366f1",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chipText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  responsibilitiesSection: {
    gap: 10,
  },
  respItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  respText: {
    fontSize: 14,
    color: isDark ? "#cbd5e1" : "#475569",
    flex: 1,
    lineHeight: 20,
    fontWeight: '500',
  },
});