import { apiClient } from "../util/api.js";

export const placeOrder = ({ addressId, paymentMethod = "cod" }) =>
  apiClient.post("/orders", { addressId, paymentMethod });

export const getMyOrders = (params = {}) =>
  apiClient.get("/orders", { params });

export const getOrderById = (orderId) =>
  apiClient.get(`/orders/${orderId}`);

export const getOrderTracking = (orderId) =>
  apiClient.get(`/orders/${orderId}/tracking`);

export const cancelOrder = (orderId, reason) =>
  apiClient.patch(`/orders/${orderId}/cancel`, {
    reason: reason || "Cancelled by customer",
  });

export const rescheduleShipment = (orderId, shipmentId, payload) =>
  apiClient.post(`/orders/${orderId}/shipments/${shipmentId}/reschedule`, payload);

export const requestOrderReturn = (orderId, payload) =>
  apiClient.post(`/orders/${orderId}/returns`, payload);

export const checkDeliveryAvailability = (payload) =>
  apiClient.post("/orders/delivery/check", payload);
