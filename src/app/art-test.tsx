/** Dev-only preview grid for LessonArt. Not reachable in production. */
import { ScrollView, View, Text } from 'react-native';
import { LessonArt } from '@/components/lesson-art';
import { COURSES } from '@/lib/curriculum';
import { FontSize } from '@/constants/theme';

export default function ArtTest() {
  if (!__DEV__) return null;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0B0710' }} contentContainerStyle={{ padding: 16, paddingTop: 60 }}>
      {COURSES.map((c) => (
        <View key={c.id} style={{ marginBottom: 20 }}>
          <Text style={{ color: '#fff', fontSize: FontSize.small, marginBottom: 8 }}>{c.title}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {Array.from({ length: c.totalLessons }, (_, i) => (
              <View
                key={i}
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 33,
                  backgroundColor: '#181022',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: '#2A1D3A',
                }}>
                <LessonArt courseId={c.id} num={i + 1} size={44} />
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
