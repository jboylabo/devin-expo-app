import {
  Button,
  Checkbox,
  Column,
  Host,
  Picker,
  Row,
  Slider,
  Spacer,
  Switch,
  Text,
} from '@expo/ui';
import { useState } from 'react';
import {
  Platform,
  ScrollView as RNScrollView,
  StyleSheet,
  useColorScheme,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Colors, Spacing } from '@/constants/theme';

type AccentColor = 'blue' | 'green' | 'orange';

const accentColors: Record<AccentColor, string> = {
  blue: '#208AEF',
  green: '#19A974',
  orange: '#F57C00',
};

const accentLabels: Record<AccentColor, string> = {
  blue: 'ブルー',
  green: 'グリーン',
  orange: 'オレンジ',
};

export default function ExpoUIScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(false);
  const [intensity, setIntensity] = useState(0.65);
  const [accent, setAccent] = useState<AccentColor>('blue');
  const [count, setCount] = useState(0);
  const { width: windowWidth } = useWindowDimensions();
  const contentWidth = Math.min(windowWidth - Spacing.four * 2, 560);
  const cardContentWidth = contentWidth - Spacing.four * 2;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <RNScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.contentContainer,
            { paddingBottom: BottomTabInset + Spacing.five },
          ]}
          showsVerticalScrollIndicator={false}>
          <Host
            matchContents={{ vertical: true }}
            style={{ width: contentWidth }}
            colorScheme={colorScheme ?? undefined}
            seedColor={accentColors[accent]}>
            <Column spacing={20} style={{ width: contentWidth }}>
              <Column spacing={Spacing.two} alignment="center" style={{ width: contentWidth }}>
                <Text
                  textStyle={{
                    color: theme.text,
                    fontSize: 32,
                    fontWeight: '700',
                    textAlign: 'center',
                  }}>
                  Expo UI
                </Text>
                <Text
                  numberOfLines={2}
                  textStyle={{
                    color: theme.textSecondary,
                    fontSize: 15,
                    lineHeight: 21,
                    textAlign: 'center',
                  }}>
                  SwiftUI と Jetpack Compose のネイティブコンポーネントをひとつの画面で確認できます
                </Text>
              </Column>

              <Column
                spacing={Spacing.three}
                style={{
                  width: contentWidth,
                  backgroundColor: theme.backgroundElement,
                  borderRadius: 24,
                  padding: Spacing.four,
                }}>
                <Row alignment="center" style={{ width: cardContentWidth }}>
                  <Text textStyle={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                    ネイティブコントロール
                  </Text>
                  <Spacer flexible />
                  <Text textStyle={{ fontSize: 24 }}>✨</Text>
                </Row>

                <Switch
                  label="通知を受け取る"
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                />
                <Checkbox
                  label="触覚フィードバック"
                  value={hapticsEnabled}
                  onValueChange={setHapticsEnabled}
                />

                <Column spacing={Spacing.two} style={{ width: cardContentWidth }}>
                  <Row alignment="center" style={{ width: cardContentWidth }}>
                    <Text textStyle={{ color: theme.text, fontSize: 15, fontWeight: '600' }}>
                      エフェクト強度
                    </Text>
                    <Spacer flexible />
                    <Text textStyle={{ color: theme.textSecondary, fontSize: 14 }}>
                      {`${Math.round(intensity * 100)}%`}
                    </Text>
                  </Row>
                  <Slider value={intensity} onValueChange={setIntensity} min={0} max={1} step={0.05} />
                </Column>
              </Column>

              <Column
                spacing={Spacing.three}
                style={{
                  width: contentWidth,
                  backgroundColor: theme.backgroundElement,
                  borderRadius: 24,
                  padding: Spacing.four,
                }}>
                <Text textStyle={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                  カスタマイズ
                </Text>

                <Column spacing={Spacing.two} style={{ width: cardContentWidth }}>
                  <Text textStyle={{ color: theme.textSecondary, fontSize: 14 }}>
                    アクセントカラー
                  </Text>
                  <Picker
                    selectedValue={accent}
                    onValueChange={setAccent}
                    accessibilityLabel="アクセントカラー">
                    <Picker.Item label="ブルー" value="blue" />
                    <Picker.Item label="グリーン" value="green" />
                    <Picker.Item label="オレンジ" value="orange" />
                  </Picker>
                </Column>

                <Row alignment="center" spacing={Spacing.two} style={{ width: cardContentWidth }}>
                  <Button label="カウント +1" onPress={() => setCount((value) => value + 1)} />
                  <Button variant="outlined" label="リセット" onPress={() => setCount(0)} />
                </Row>
              </Column>

              <Column
                spacing={Spacing.two}
                style={{
                  width: contentWidth,
                  backgroundColor: theme.backgroundElement,
                  borderRadius: 24,
                  padding: Spacing.four,
                }}>
                <Text textStyle={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                  現在の状態
                </Text>
                <Text textStyle={{ color: theme.textSecondary, fontSize: 15, lineHeight: 22 }}>
                  {`プラットフォーム: ${Platform.OS === 'ios' ? 'SwiftUI (iOS)' : 'Jetpack Compose (Android)'}`}
                </Text>
                <Text textStyle={{ color: theme.textSecondary, fontSize: 15, lineHeight: 22 }}>
                  {`アクセント: ${accentLabels[accent]} / カウント: ${count}`}
                </Text>
                <Text textStyle={{ color: theme.textSecondary, fontSize: 15, lineHeight: 22 }}>
                  {`通知: ${notificationsEnabled ? 'オン' : 'オフ'} / 触覚: ${hapticsEnabled ? 'オン' : 'オフ'}`}
                </Text>
              </Column>
            </Column>
          </Host>
        </RNScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
    paddingTop: Spacing.two,
  },
});
