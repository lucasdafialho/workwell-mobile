import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { chatService, ChatMessage } from '../../services/modules/chatService';
import { palette, radii, spacing, typography } from '../../styles/theme';
import { useUIStore } from '../../store/uiStore';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Surface } from '../../components/layout/Surface';

export const ChatScreen = () => {
  const navigation = useNavigation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const { setLoading, setError } = useUIStore();
  const flatListRef = useRef<FlatList<ChatMessage>>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const history = await chatService.history();
        setMessages(history);
      } catch (error) {
        setError('Não foi possível carregar o histórico do assistente.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [setError, setLoading]);

  const sendMessage = async () => {
    if (!input.trim() || isSending) return;

    const optimisticMessage: ChatMessage = {
      id: `local-${Date.now()}`,
      content: input.trim(),
      createdAt: new Date().toISOString(),
      sender: 'user',
    };

    setMessages((prev) => [...prev, optimisticMessage]);
    setInput('');
    setIsSending(true);

    try {
      const response = await chatService.send(optimisticMessage.content);
      setMessages((prev) => [...prev, response]);
      flatListRef.current?.scrollToEnd({ animated: true });
    } catch (error) {
      setError('Não foi possível enviar a mensagem.');
      setMessages((prev) => prev.filter((message) => message.id !== optimisticMessage.id));
    } finally {
      setIsSending(false);
    }
  };

  const renderItem = ({ item }: { item: ChatMessage }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageWrapper, isUser ? styles.userWrapper : styles.assistantWrapper]}>
        <View style={[styles.messageContainer, isUser ? styles.messageUser : styles.messageAssistant]}>
          <Text style={[styles.messageText, isUser ? styles.messageTextUser : styles.messageTextAssistant]}>
            {item.content}
          </Text>
          <Text style={styles.timestamp}>
            {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer backgroundColor={palette.background}>
        <View style={styles.flex}>
          <Surface style={styles.headerCard}>
            <View style={styles.headerTop}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color={palette.text} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Assistente WorkWell</Text>
            </View>
            <Text style={styles.headerSubtitle}>
              Compartilhe como está se sentindo e receba dicas personalizadas de bem-estar.
            </Text>
          </Surface>
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
          <Surface style={styles.inputCard} padded={false}>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Conte-nos o que está acontecendo..."
                placeholderTextColor={palette.textMuted}
                value={input}
                onChangeText={setInput}
                multiline
              />
              <TouchableOpacity
                style={[styles.sendButton, (isSending || !input.trim()) && styles.sendButtonDisabled]}
                onPress={sendMessage}
                disabled={isSending || !input.trim()}
              >
                <LinearGradient
                  colors={palette.gradientPrimary}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.sendGradient}
                >
                  <Text style={styles.sendButtonText}>{isSending ? '...' : 'Enviar'}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </Surface>
        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
    gap: spacing.md,
  },
  headerCard: {
    gap: spacing.sm,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  backButton: {
    padding: spacing.xs,
    marginLeft: -spacing.xs,
  },
  headerTitle: {
    fontFamily: typography.semibold,
    fontSize: 18,
    color: palette.text,
  },
  headerSubtitle: {
    fontFamily: typography.regular,
    fontSize: 14,
    color: palette.textSecondary,
    lineHeight: 20,
  },
  listContent: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  messageWrapper: {
    flexDirection: 'row',
  },
  userWrapper: {
    justifyContent: 'flex-end',
  },
  assistantWrapper: {
    justifyContent: 'flex-start',
  },
  messageContainer: {
    maxWidth: '80%',
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  messageUser: {
    backgroundColor: palette.primary,
  },
  messageAssistant: {
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  messageTextUser: {
    color: '#fff',
    fontFamily: typography.medium,
  },
  messageTextAssistant: {
    color: palette.text,
    fontFamily: typography.regular,
  },
  timestamp: {
    alignSelf: 'flex-end',
    fontSize: 11,
    fontFamily: typography.regular,
    color: palette.textMuted,
  },
  inputCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.border,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    padding: spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: 48,
    maxHeight: 140,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: typography.regular,
    color: palette.text,
  },
  sendButton: {
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  sendButtonDisabled: {
    opacity: 0.6,
  },
  sendGradient: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    color: '#fff',
    fontFamily: typography.semibold,
  },
});
