// Orders Screen (Q2) — place, view and delete food orders stored in
// Cloud Firestore. Orders are scoped to the current user.
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import { validateOrder } from '../utils/validation';
import { COLORS, SIZES, SHADOW } from '../theme/colors';

export default function OrdersScreen({ route }) {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({ foodName: '', quantity: '', price: '' });
  const [errors, setErrors] = useState({});

  // Subscribe to this user's orders in real time.
  // We only filter by userId (no composite index needed) and sort by
  // newest-first in JavaScript below.
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        // Sort newest first; orders still being written have no
        // server timestamp yet, so treat those as "now".
        list.sort((a, b) => {
          const ta = a.createdAt?.toMillis ? a.createdAt.toMillis() : Date.now();
          const tb = b.createdAt?.toMillis ? b.createdAt.toMillis() : Date.now();
          return tb - ta;
        });
        setOrders(list);
        setLoading(false);
      },
      (error) => {
        console.warn('Orders listener error', error);
        setLoading(false);
        Alert.alert('Error', 'Could not load your orders.');
      }
    );
    return unsubscribe;
  }, [user]);

  // Pre-fill the form when navigated here from a food details screen.
  useEffect(() => {
    const prefill = route?.params?.prefill;
    if (prefill) {
      setForm({
        foodName: prefill.name || '',
        quantity: '1',
        price: String(prefill.price || ''),
      });
      setModalVisible(true);
    }
  }, [route?.params?.prefill]);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const resetForm = () => {
    setForm({ foodName: '', quantity: '', price: '' });
    setErrors({});
  };

  // Save a new order document to Firestore.
  const placeOrder = async () => {
    const validationErrors = validateOrder(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        foodName: form.foodName.trim(),
        quantity: Number(form.quantity),
        price: Number(form.price),
        total: Number(form.quantity) * Number(form.price),
        createdAt: serverTimestamp(),
      });
      setModalVisible(false);
      resetForm();
      Alert.alert('Order Placed', 'Your food order has been saved.');
    } catch (e) {
      console.warn('Place order failed', e);
      Alert.alert('Error', 'Could not place your order. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Delete an order document after confirmation.
  const deleteOrder = (id, name) => {
    Alert.alert('Delete Order', `Remove "${name}" from your orders?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteDoc(doc(db, 'orders', id));
          } catch (e) {
            Alert.alert('Error', 'Could not delete the order.');
          }
        },
      },
    ]);
  };

  // Convert a Firestore timestamp into a readable string.
  const formatTime = (ts) => {
    if (!ts?.toDate) return 'Just now';
    const d = ts.toDate();
    return d.toLocaleDateString() + '  •  ' + d.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderOrder = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderIcon}>
        <Ionicons name="fast-food" size={22} color={COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.orderName}>{item.foodName}</Text>
        <Text style={styles.orderMeta}>
          Qty: {item.quantity}  •  ${Number(item.price).toFixed(2)} each
        </Text>
        <Text style={styles.orderTime}>
          <Ionicons name="time-outline" size={12} color={COLORS.textMuted} />{' '}
          {formatTime(item.createdAt)}
        </Text>
      </View>
      <View style={styles.orderRight}>
        <Text style={styles.orderTotal}>
          ${Number(item.total ?? item.price * item.quantity).toFixed(2)}
        </Text>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteOrder(item.id, item.foodName)}
        >
          <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />
      <Header
        title="My Orders"
        subtitle={`${orders.length} order${orders.length === 1 ? '' : 's'}`}
        rightIcon="add-circle"
        onRightPress={() => {
          resetForm();
          setModalVisible(true);
        }}
      />

      {loading ? (
        <Loader message="Loading your orders..." />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <EmptyState
              icon="receipt-outline"
              title="No orders yet"
              message="Tap the + button above to place your first food order."
            />
          }
        />
      )}

      {/* Floating place-order button */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.9}
        onPress={() => {
          resetForm();
          setModalVisible(true);
        }}
      >
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>

      {/* Place order modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Place an Order</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textLight} />
              </TouchableOpacity>
            </View>

            <CustomInput
              label="Food Name"
              icon="fast-food-outline"
              placeholder="e.g. Margherita Pizza"
              value={form.foodName}
              onChangeText={(v) => update('foodName', v)}
              error={errors.foodName}
            />
            <CustomInput
              label="Quantity"
              icon="layers-outline"
              placeholder="e.g. 2"
              keyboardType="number-pad"
              value={form.quantity}
              onChangeText={(v) => update('quantity', v)}
              error={errors.quantity}
            />
            <CustomInput
              label="Price (per item)"
              icon="cash-outline"
              placeholder="e.g. 9.99"
              keyboardType="decimal-pad"
              value={form.price}
              onChangeText={(v) => update('price', v)}
              error={errors.price}
            />

            <CustomButton
              title="Place Order"
              icon="checkmark-circle-outline"
              onPress={placeOrder}
              loading={submitting}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  list: {
    padding: SIZES.padding,
    paddingBottom: 150,
    flexGrow: 1,
  },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: 14,
    marginBottom: 12,
    ...SHADOW.soft,
  },
  orderIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  orderName: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  orderMeta: {
    fontSize: SIZES.small,
    color: COLORS.textLight,
    marginTop: 3,
  },
  orderTime: {
    fontSize: SIZES.tiny,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderTotal: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    color: COLORS.primary,
  },
  deleteBtn: {
    marginTop: 8,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FDECEC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 90,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.card,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: SIZES.radiusLg,
    borderTopRightRadius: SIZES.radiusLg,
    padding: SIZES.padding + 6,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  modalTitle: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.text,
  },
});
