import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { User } from '../types/User';

interface UserCardProps {
    user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.username}>@{user.username}</Text>
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.label}>Email:</Text>
                <Text style={styles.value}>{user.email}</Text>
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.label}>Company:</Text>
                <Text style={styles.value}>{user.company.name}</Text>
            </View>

            <Text style={styles.catchPhrase}>"{user.company.catchPhrase}"</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        padding: 20,
        marginVertical: 10,
        marginHorizontal: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    header: {
        marginBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        paddingBottom: 8,
    },
    name: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1a1a1a',
    },
    username: {
        fontSize: 14,
        color: '#888',
        marginTop: 2,
    },
    infoContainer: {
        flexDirection: 'row',
        marginBottom: 6,
        alignItems: 'center',
    },
    label: {
        fontWeight: '600',
        color: '#555',
        marginRight: 8,
        width: 70,
    },
    value: {
        color: '#333',
        flex: 1,
    },
    catchPhrase: {
        marginTop: 12,
        fontStyle: 'italic',
        color: '#666',
        fontSize: 12,
        textAlign: 'center',
    },
});
