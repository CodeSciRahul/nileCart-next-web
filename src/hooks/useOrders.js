"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.js";
import { showSuccessToast } from "../lib/toast.js";
import {
  cancelOrder,
  getMyOrders,
  getOrderById,
  getOrderTracking,
  requestOrderReturn,
  rescheduleShipment,
} from "../services/orderService.js";

export const useMyOrders = (params = {}) =>
  useQuery({
    queryKey: queryKeys.orders(params),
    queryFn: () => getMyOrders(params),
  });

export const useOrderDetail = (orderId, enabled = true) =>
  useQuery({
    queryKey: queryKeys.orderDetail(orderId),
    queryFn: () => getOrderById(orderId),
    enabled: Boolean(orderId) && enabled,
  });

export const useOrderTracking = (orderId, enabled = true) =>
  useQuery({
    queryKey: queryKeys.orderTracking(orderId),
    queryFn: () => getOrderTracking(orderId),
    enabled: Boolean(orderId) && enabled,
    refetchInterval: (query) => {
      const shipments = query.state.data?.shipments || [];
      const isLive = shipments.some((s) =>
        ["out_for_delivery", "arrived_at_customer", "heading_to_pickup"].includes(
          s.status
        )
      );
      return isLive ? 15000 : false;
    },
  });

export const useCancelOrder = (orderId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (reason) => cancelOrder(orderId, reason),
    onSuccess: () => {
      showSuccessToast("Order cancelled");
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    meta: { errorMessage: "Could not cancel order." },
  });
};

export const useRescheduleShipment = (orderId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ shipmentId, scheduledDeliveryAt }) =>
      rescheduleShipment(orderId, shipmentId, { scheduledDeliveryAt }),
    onSuccess: () => {
      showSuccessToast("Delivery rescheduled");
      queryClient.invalidateQueries({ queryKey: queryKeys.orderTracking(orderId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.orderDetail(orderId) });
    },
    meta: { errorMessage: "Could not reschedule delivery." },
  });
};

export const useRequestOrderReturn = (orderId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ shipmentId, reason }) =>
      requestOrderReturn(orderId, { shipmentId, reason }),
    onSuccess: () => {
      showSuccessToast("Return request submitted");
      queryClient.invalidateQueries({ queryKey: queryKeys.orderTracking(orderId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.orderDetail(orderId) });
    },
    meta: { errorMessage: "Could not submit return request." },
  });
};
