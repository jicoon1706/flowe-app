import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FolderOpen, Plus } from 'lucide-react-native';
import { colors } from '../../theme';

const MOCK_PROJECTS = [
  { id: '1', name: 'Investing Notes', entries: 12, lastUpdated: '2 hours ago' },
  { id: '2', name: 'Budget Tips', entries: 5, lastUpdated: 'Yesterday' },
];

export default function LearnScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Learn</Text>
        <Pressable style={styles.addButton}><Plus size={20} color={colors.primary} /></Pressable>
      </View>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Nota Kewangan Peribadi</Text>
        <Text style={styles.heroSubtitle}>2 projects • 17 entries • 3 images</Text>
      </View>
      <Pressable style={styles.newProjectButton}>
        <Plus size={20} color={colors.primary} />
        <Text style={styles.newProjectText}>New Project</Text>
      </Pressable>
      <Text style={styles.sectionTitle}>YOUR PROJECTS</Text>
      {MOCK_PROJECTS.length === 0 ? (
        <View style={styles.empty}><Text style={styles.emptyText}>Belum ada projek</Text></View>
      ) : (
        <ScrollView style={styles.projectList}>
          {MOCK_PROJECTS.map((project) => (
            <Pressable key={project.id} style={styles.projectCard}>
              <View style={styles.projectIcon}><FolderOpen size={24} color={colors.primary} /></View>
              <View style={styles.projectInfo}>
                <Text style={styles.projectName}>{project.name}</Text>
                <Text style={styles.projectMeta}>{project.entries} entries • {project.lastUpdated}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  addButton: { padding: 8 },
  hero: { backgroundColor: colors.primary, marginHorizontal: 16, borderRadius: 16, padding: 20, marginBottom: 16 },
  heroTitle: { fontSize: 18, fontWeight: '700', color: colors.primaryForeground, marginBottom: 4 },
  heroSubtitle: { fontSize: 12, color: colors.primaryForeground, opacity: 0.8 },
  newProjectButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.card, marginHorizontal: 16, borderRadius: 12, paddingVertical: 14, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.muted, marginBottom: 24 },
  newProjectText: { fontSize: 14, fontWeight: '500', color: colors.primary },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: colors.mutedForeground, marginBottom: 12, paddingHorizontal: 16, textTransform: 'uppercase' },
  projectList: { paddingHorizontal: 16, flex: 1 },
  projectCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 12, gap: 12 },
  projectIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: colors.primary + '20', alignItems: 'center', justifyContent: 'center' },
  projectInfo: { flex: 1 },
  projectName: { fontSize: 16, fontWeight: '500', color: colors.foreground, marginBottom: 4 },
  projectMeta: { fontSize: 12, color: colors.mutedForeground },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 14, color: colors.mutedForeground },
});