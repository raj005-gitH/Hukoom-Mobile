import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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

const categories = [
  { title: 'Plumber', tone: '#dbeafe' },
  { title: 'Electrician', tone: '#fef3c7' },
  { title: 'Maid', tone: '#fce7f3' },
  { title: 'Mechanic', tone: '#dcfce7' },
  { title: 'Cleaner', tone: '#e0f2fe' },
  { title: 'Painter', tone: '#ede9fe' }
];

const statusColor = {
  open: colors.warning,
  accepted: colors.primary,
  completed: colors.success,
  cancelled: colors.danger
};

const statusBackground = {
  open: colors.warningSoft,
  accepted: colors.primaryLight,
  completed: colors.successSoft,
  cancelled: colors.dangerSoft
};

const RequestsScreen = () => {
  const { user } = useAuth();
  const [scope, setScope] = useState('mine');
  const [searchQuery, setSearchQuery] = useState('');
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

  const renderHomeHeader = () => (
    <View style={styles.homeHeader}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerMark}>
            <Text style={styles.headerMarkText}>H</Text>
          </View>
          <Text style={styles.eyebrow}>Hukoom marketplace</Text>
          <Text style={styles.title}>Find trusted help nearby</Text>
        </View>
        <Text style={styles.subtitle}>
          {user?.role === 'hero' ? 'Browse open jobs and manage accepted work.' : 'Track your requests and discover popular services.'}
        </Text>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchLabel}>Search services</Text>
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Try plumber, cleaner, mechanic"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.categorySection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular categories</Text>
          <Text style={styles.sectionMeta}>{categories.length} services</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => (
            <View key={category.title} style={styles.categoryCard}>
              <View style={[styles.categoryIcon, { backgroundColor: category.tone }]}>
                <Text style={styles.categoryInitial}>{category.title.charAt(0)}</Text>
              </View>
              <Text style={styles.categoryTitle}>{category.title}</Text>
            </View>
          ))}
        </ScrollView>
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
    </View>
  );

  const renderEmptyState = () => (
    <View style={loading ? styles.loading : styles.empty}>
      {loading ? (
        <ActivityIndicator color={colors.primary} size="large" />
      ) : (
        <>
          <View style={styles.emptyMark}>
            <Text style={styles.emptyMarkText}>H</Text>
          </View>
          <Text style={styles.emptyTitle}>No requests found</Text>
          <Text style={styles.emptyText}>
            Your Hukoom board is ready. Switch tabs or create a new service request to get started.
          </Text>
          <View style={styles.emptyChips}>
            <Text style={styles.emptyChip}>Plumber</Text>
            <Text style={styles.emptyChip}>Cleaner</Text>
            <Text style={styles.emptyChip}>Electrician</Text>
          </View>
        </>
      )}
    </View>
  );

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
            <View style={styles.metaRow}>
              <Text style={styles.serviceBadge}>{item.category}</Text>
              <Text style={styles.meta}>{item.location}</Text>
            </View>
          </View>
          <Text
            style={[
              styles.status,
              {
                color: statusColor[item.status] || colors.muted,
                backgroundColor: statusBackground[item.status] || colors.surfaceSoft
              }
            ]}
          >
            {item.status}
          </Text>
        </View>

        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.peopleRow}>
          <Text style={styles.peopleText}>Requested by {item.createdBy?.name || 'User'}</Text>
          {item.acceptedBy ? <Text style={styles.heroBadge}>Hero {item.acceptedBy.name}</Text> : null}
        </View>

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
      <FlatList
        data={loading ? [] : requests}
        keyExtractor={(item) => item._id}
        renderItem={renderRequest}
        ListHeaderComponent={renderHomeHeader}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  homeHeader: {
    gap: 20
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: 22,
    backgroundColor: colors.navy,
    gap: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 4
  },
  headerContent: {
    alignItems: 'center',
    gap: 6
  },
  headerMark: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface
  },
  headerMarkText: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '900'
  },
  eyebrow: {
    color: colors.backgroundAlt,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0
  },
  title: {
    color: colors.surface,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    textAlign: 'center'
  },
  subtitle: {
    color: colors.backgroundAlt,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center'
  },
  searchBox: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.surface,
    gap: 10,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 2
  },
  searchLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '900'
  },
  searchInput: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceSoft,
    color: colors.text,
    fontSize: 15,
    paddingHorizontal: 14
  },
  categorySection: {
    gap: 12
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900'
  },
  sectionMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700'
  },
  categoryList: {
    gap: 12,
    paddingRight: 4
  },
  categoryCard: {
    width: 104,
    minHeight: 112,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 12,
    justifyContent: 'space-between',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 2
  },
  categoryIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center'
  },
  categoryInitial: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '900'
  },
  categoryTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800'
  },
  segment: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    padding: 4
  },
  segmentButton: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12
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
    gap: 14,
    paddingBottom: 24,
    flexGrow: 1
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 18,
    gap: 14,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 2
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
    fontWeight: '900'
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8
  },
  serviceBadge: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999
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
    overflow: 'hidden',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'capitalize'
  },
  peopleRow: {
    gap: 8
  },
  peopleText: {
    color: colors.muted,
    fontSize: 13
  },
  heroBadge: {
    alignSelf: 'flex-start',
    color: colors.accent,
    fontSize: 12,
    fontWeight: '900',
    backgroundColor: colors.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 54,
    paddingHorizontal: 20,
    gap: 12
  },
  emptyMark: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryLight
  },
  emptyMarkText: {
    color: colors.primary,
    fontSize: 26,
    fontWeight: '900'
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900'
  },
  emptyText: {
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 21
  },
  emptyChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4
  },
  emptyChip: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999
  }
});

export default RequestsScreen;
