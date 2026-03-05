import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import * as Sentry from '@sentry/react-native';

Sentry.init({
    dsn: 'https://583b0886c03963b66f1f8c814e36819a@o4510975206686720.ingest.de.sentry.io/4510991031926864',

    // Adds more context data to events (IP address, cookies, user, etc.)
    // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
    sendDefaultPii: true,

    // Enable Logs
    enableLogs: true,

    // Configure Session Replay
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1,
    integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

    // uncomment the line below to enable Spotlight (https://spotlightjs.com)
    // spotlight: __DEV__,
});

export default Sentry.wrap(function App() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Testando o Sentry via MCP com o Cursor
            </Text>
            <StatusBar style="auto" />

            <TouchableOpacity
                style={styles.button}
                onPress={() => Sentry.captureException(new Error('Test error'))}
            >
                <Text style={styles.buttonText}>
                    Test error
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() =>
                    Alert.alert(
                        'Resolvido com IA',
                        'Este erro foi identificado e corrigido automaticamente pelo Cursor com a integração do Sentry MCP.'
                    )
                }
            >
                <Text style={styles.buttonText}>
                    Test error 2
                </Text>
            </TouchableOpacity>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        padding: 10,
        backgroundColor: 'blue',
        borderRadius: 5,
        height: 56,
        width: 300,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
