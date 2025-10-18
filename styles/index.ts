import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        paddingTop: 80,
        backgroundColor: '#f5f5f5'
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#4f46e5',
    },
    subtitle: {
        marginVertical: 16,
        fontSize: 16,
        color: '#666',
        fontStyle: 'italic'
    },
    input: {
       width: '100%',
       height: 50,
       backgroundColor: 'white',
       borderRadius: 10,
       borderColor: '#333',
       borderWidth: StyleSheet.hairlineWidth,
       paddingHorizontal: 16,
    },
    button: {
        backgroundColor: '#4f46e5',
        height: 40,
        width: '100%',
        marginVertical: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    button_text: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    card: {
        backgroundColor: 'white',
        borderWidth: 1,
        padding: 20,
        borderColor: '#DDD',
        width: '100%',
        borderRadius: 8,
        marginTop: 10,
    },
    card_title: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    card_text: {
        marginTop: 10,
    }
})