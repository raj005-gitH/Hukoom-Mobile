import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Button from '../../components/Button';
import Screen from '../../components/Screen';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import colors from '../../theme/colors';

const scopes = [
  { label: 'Mine', value: 'mine' },
  { label: 'Open', value: 'open' },
  { label: 'Assigned', value: 'assigned' }
];

const statusColor = {
  open: colors.accent,
  accepted: colors.primary,
  completed: colors.success,
  cancelled: colors.danger
};

const RequestsScreen = () => {
  const { user } = useAuth();
  const [scope, setScope] = useState('mine');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionId, setActionId] = useState(null);

  const loadRequests = useCallback(async () => {
    const { data } = await api.get('/requests', { params: { scope } });
    setRequests(data.requests);
  }, [scope]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      setLoading(true);

      loadRequests()
        .catch((error) => {
          if (isActive) {
            Alert.alert('Could not load requests', error.response?.data?.message || 'Please try again.');
          }
        })
        .finally(() => {
          if (isActive) {
            setLoading(false);
          }
        });

      return () => {
        isActive = false;
      };
    }, [loadRequests])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await loadRequests();
    } catch (error) {
      Alert.alert('Could not refresh', error.response?.data?.message || 'Please try again.');
    } finally {
      setRefreshing(false);
    }
  };

  const performAction = async (requestId, action) => {
    setActionId(requestId);
    try {
      await api.patch(`/requests/${requestId}/${action}`);
      await loadRequests();
    } catch (error) {
      Alert.alert('Action failed', error.response?.data?.message || 'Please try again.');
    } finally {
      setActionId(null);
    }
  };

  const renderRequest = ({ item }) => {
    const canAccept = user?.role === 'hero' && item.status === 'open' && scope === 'open';
    const canComplete =
      user?.role === 'hero' &&
      item.status === 'accepted' &&
      item.acceptedBy?._id === user.id;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleBlock}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.meta}>{item.category} - {item.location}</Text>
          </View>
          <Text style={[styles.status, { color: statusColor[item.status] || colors.muted }]}>
            {item.status}
          </Text>
        </View>

        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.meta}>Requested by {item.createdBy?.name || 'User'}</Text>
        {item.acceptedBy ? <Text style={styles.meta}>Hero {item.acceptedBy.name}</Text> : null}

        {canAccept ? (
          <Button
            title="Accept request"
            loading={actionId === item._id}
            onPress={() => performAction(item._id, 'accept')}
          />
        ) : null}
        {canComplete ? (
          <Button
            title="Mark completed"
            loading={actionId === item._id}
            onPress={() => performAction(item._id, 'complete')}
          />
        ) : null}
      </View>
    );
  };

  return (
    <Screen scroll={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Service requests</Text>
        <Text style={styles.subtitle}>
          {user?.role === 'hero' ? 'View open jobs or manage your accepted work.' : 'Track the requests you created.'}
        </Text>
      </View>

      <View style={styles.segment}>
        {scopes.map((item) => (
          <Pressable
            key={item.value}
            onPress={() => setScope(item.value)}
            style={[styles.segmentButton, scope === item.value && styles.segmentButtonActive]}
          >
            <Text style={[styles.segmentText, scope === item.value && styles.segmentTextActive]}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item._id}
          renderItem={renderRequest}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No requests found</Text>
              <Text style={styles.emptyText}>Switch tabs or create a new service request.</Text>
            </View>
          }
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    gap: 8
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16
  },
  segment: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.surface
  },
  segmentButton: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center'
  },
  segmentButtonActive: {
    backgroundColor: colors.primary
  },
  segmentText: {
    color: colors.muted,
    fontWeight: '700'
  },
  segmentTextActive: {
    color: colors.surface
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  list: {
    gap: 12,
    paddingBottom: 24
  },
  card: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 16,
    gap: 12
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12
  },
  titleBlock: {
    flex: 1,
    gap: 4
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  description: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22
  },
  meta: {
    color: colors.muted,
    fontSize: 13
  },
  status: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'capitalize'
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 8
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  emptyText: {
    color: colors.muted,
    textAlign: 'center'
  }
});

export default RequestsScreen;
