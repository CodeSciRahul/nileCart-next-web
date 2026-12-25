"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Package,
  Phone,
  RotateCcw,
  ShieldCheck,
  Truck,
  XCircle,
} from "lucide-react";
import {
  useCancelOrder,
  useOrderDetail,
  useOrderTracking,
  useRequestOrderReturn,
  useRescheduleShipment,
} from "@/hooks/useOrders";
import { useRetryCheckout } from "@/hooks/usePayment";
import { CURRENCY_CONFIG, formatCurrency } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import OptimizedImage from "@/components/ui/OptimizedImage";

const PRE_PICKUP_STATUSES = new Set([
  "pending",
  "confirmed",
  "packed",
  "awaiting_assignment",
  "rider_assigned",
  "rider_accepted",
  "heading_to_pickup",
  "arrived_at_pickup",
  "pickup_failed",
]);

const ORDER_STATUS_LABELS = {
  placed: "Order Placed",
  confirmed: "Confirmed",
  packed: "Packed",
  partially_shipped: "Partially Shipped",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  partially_delivered: "Partially Delivered",
  delivered: "Delivered",
  delivery_failed: "Delivery Attempt Failed",
  cancelled: "Cancelled",
  returned: "Returned",
};

const SHIPMENT_LABELS = {
  pending: "Awaiting Seller",
  confirmed: "Confirmed",
  packed: "Packed & Ready",
  awaiting_assignment: "Finding Rider",
  rider_assigned: "Rider Assigned",
  rider_accepted: "Rider Accepted",
  heading_to_pickup: "Rider Heading to Store",
  arrived_at_pickup: "Rider at Store",
  picked_up: "Picked Up",
  out_for_delivery: "Out for Delivery",
  arrived_at_customer: "Rider Arrived",
  delivered: "Delivered",
  pickup_failed: "Pickup Delayed",
  delivery_failed: "Delivery Failed",
  rto_initiated: "Returning to Seller",
  returned: "Returned",
  cancelled: "Cancelled",
};

const TRACKING_STEPS = [
  { key: "placed", label: "Placed" },
  { key: "confirmed", label: "Confirmed" },
  { key: "packed", label: "Packed" },
  { key: "shipped", label: "Shipped" },
  { key: "out_for_delivery", label: "Out for Delivery" },
  { key: "delivered", label: "Delivered" },
];

const canCancelOrder = (order) => {
  if (!order) return false;
  const s = order.orderStatus;
  if (!s || ["cancelled", "returned", "delivered"].includes(s)) return false;
  if (order.shipments?.length) {
    return order.shipments
      .filter((sh) => sh.type !== "return" && sh.status !== "cancelled")
      .every((sh) => PRE_PICKUP_STATUSES.has(sh.status));
  }
  if (!["placed", "confirmed"].includes(s)) return false;
  if (order.paymentMethod === "card" && order.paymentStatus === "paid") return false;
  return true;
};

export default function OrderDetailPage({ orderId, highlightReschedule = false }) {
  const { data: orderData, isLoading, isError } = useOrderDetail(orderId);
  const { data: trackingData } = useOrderTracking(orderId);
  const cancelMutation = useCancelOrder(orderId);
  const retryMutation = useRetryCheckout();
  const rescheduleMutation = useRescheduleShipment(orderId);
  const returnMutation = useRequestOrderReturn(orderId);

  const [showCancel, setShowCancel] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [activeTrackingUrl, setActiveTrackingUrl] = useState(null);

  const order = orderData?.order;
  const shipments = trackingData?.shipments || [];

  if (isLoading) {
    return <p className="text-sm text-brand-gray">Loading order details...</p>;
  }

  if (isError || !order) {
    return (
      <div className="rounded-xl border border-brand-cream bg-brand-white p-6 text-center">
        <p className="text-sm text-red-600">Could not load this order.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/account/orders">Back to Orders</Link>
        </Button>
      </div>
    );
  }

  const status = order.orderStatus || "placed";
  const normalizedStepKey =
    status === "partially_shipped"
      ? "shipped"
      : status === "partially_delivered"
        ? "out_for_delivery"
        : status;
  const currentStepIdx = TRACKING_STEPS.findIndex((s) => s.key === normalizedStepKey);

  const showRetryPayment =
    order.paymentMethod === "card" &&
    order.paymentStatus === "pending" &&
    status !== "cancelled";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/account/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-gray hover:text-foreground"
          >
            <ArrowLeft size={14} /> Back to orders
          </Link>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Order #{order.orderNumber}
          </h2>
          <p className="text-sm text-brand-gray">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <span
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
            status === "delivered"
              ? "bg-green-100 text-green-700"
              : ["cancelled", "returned", "delivery_failed"].includes(status)
                ? "bg-red-100 text-red-700"
                : "bg-brand-amber/20 text-brand-amber"
          }`}
        >
          {ORDER_STATUS_LABELS[status] || status}
        </span>
      </div>

      {/* Progress Stepper */}
      {currentStepIdx >= 0 && (
        <div className="rounded-xl border border-brand-cream bg-brand-white p-5">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {TRACKING_STEPS.map((step, idx) => {
              const done = idx <= currentStepIdx;
              const active = idx === currentStepIdx;
              return (
                <div key={step.key} className="flex flex-col items-center text-center">
                  <div
                    className={`flex size-7 items-center justify-center rounded-full border-2 text-xs font-bold ${
                      active
                        ? "border-brand-amber bg-brand-amber text-foreground"
                        : done
                          ? "border-green-600 bg-green-600 text-white"
                          : "border-brand-cream bg-brand-white text-brand-gray"
                    }`}
                  >
                    {done ? <CheckCircle2 size={14} /> : idx + 1}
                  </div>
                  <span
                    className={`mt-1.5 text-[11px] ${
                      active
                        ? "font-bold text-foreground"
                        : done
                          ? "font-medium text-foreground"
                          : "text-brand-gray"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Shipments & Live Tracking */}
      {shipments.length > 0 && (
        <div
          className={`space-y-4 rounded-xl border bg-brand-white p-5 ${
            highlightReschedule ? "border-brand-amber ring-2 ring-brand-amber/25" : "border-brand-cream"
          }`}
        >
          <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
            Delivery Tracking ({shipments.length})
          </h3>

          {shipments.map((s) => {
            const eta = s.estimatedDeliveryAt
              ? new Date(s.estimatedDeliveryAt).toLocaleString("en-GB", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: CURRENCY_CONFIG.timezone,
                })
              : null;

            return (
              <div
                key={s._id}
                className="space-y-3 rounded-lg border border-brand-cream bg-brand-cream/25 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-foreground">
                      {s.seller?.storeName || s.shipmentNumber}
                      {s.type === "return" ? " (Return Pickup)" : ""}
                    </p>
                    <p className="text-xs text-brand-gray">{s.shipmentNumber}</p>
                  </div>
                  <span className="rounded-full bg-brand-amber/15 px-3 py-1 text-xs font-semibold text-foreground">
                    {SHIPMENT_LABELS[s.status] || s.status}
                  </span>
                </div>

                {eta && !["delivered", "cancelled", "returned"].includes(s.status) && (
                  <p className="flex items-center gap-1.5 text-xs text-foreground">
                    <Clock size={14} className="text-brand-amber" />
                    Estimated delivery: <strong>{eta}</strong>
                  </p>
                )}

                {s.driver?.name && (
                  <div className="flex flex-wrap items-center gap-3 text-xs text-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck size={14} className="text-brand-gray" />
                      Courier: <strong>{s.driver.name}</strong>
                    </span>
                    {s.driver.phone && (
                      <a
                        href={`tel:${s.driver.phone}`}
                        className="inline-flex items-center gap-1 rounded-full bg-brand-amber px-2.5 py-0.5 font-semibold text-foreground"
                      >
                        <Phone size={11} /> {s.driver.phone}
                      </a>
                    )}
                  </div>
                )}

                {s.deliveryOtp && (
                  <div className="inline-flex items-center gap-2 rounded-md border border-brand-amber/40 bg-brand-amber/15 px-3 py-1.5 text-xs font-semibold text-foreground">
                    <ShieldCheck size={15} className="text-brand-amber" />
                    Delivery OTP: <span className="font-mono text-sm tracking-widest">{s.deliveryOtp}</span>
                  </div>
                )}

                {s.failureReason && (
                  <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">
                    Delivery notice: {s.failureReason}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {s.trackingLink && (
                    <>
                      <Button
                        type="button"
                        size="sm"
                        className="bg-brand-amber text-foreground hover:bg-brand-amber/90"
                        onClick={() =>
                          setActiveTrackingUrl(
                            activeTrackingUrl === s.trackingLink ? null : s.trackingLink
                          )
                        }
                      >
                        {activeTrackingUrl === s.trackingLink
                          ? "Hide Live Map"
                          : "Track Live on Map"}
                      </Button>
                      <Button type="button" size="sm" variant="outline" asChild>
                        <a href={s.trackingLink} target="_blank" rel="noreferrer">
                          Open in New Tab <ExternalLink size={13} className="ml-1" />
                        </a>
                      </Button>
                    </>
                  )}

                  {s.status === "delivery_failed" &&
                    (s.attemptCount || 0) < (s.maxAttempts || 3) && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={rescheduleMutation.isPending}
                        onClick={() =>
                          rescheduleMutation.mutate({
                            shipmentId: s._id,
                            scheduledDeliveryAt: new Date(
                              Date.now() + 24 * 60 * 60 * 1000
                            ).toISOString(),
                          })
                        }
                      >
                        Reschedule Tomorrow
                      </Button>
                    )}

                  {s.type === "forward" && s.status === "delivered" && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={returnMutation.isPending}
                      onClick={() =>
                        returnMutation.mutate({
                          shipmentId: s._id,
                          reason: "Customer requested return",
                        })
                      }
                    >
                      Request Return
                    </Button>
                  )}
                </div>

                {activeTrackingUrl === s.trackingLink && (
                  <div className="overflow-hidden rounded-lg border border-brand-cream">
                    <iframe
                      src={s.trackingLink}
                      title={`Tracking ${s.shipmentNumber}`}
                      className="h-80 w-full bg-white"
                    />
                  </div>
                )}

                {(s.pod?.signatureUrl || s.pod?.imageUrls?.length > 0) && (
                  <div className="flex flex-wrap gap-3 border-t border-brand-cream pt-2 text-xs">
                    <span className="font-semibold text-foreground">Proof of delivery:</span>
                    {s.pod.signatureUrl && (
                      <a
                        href={s.pod.signatureUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 underline"
                      >
                        Signature
                      </a>
                    )}
                    {s.pod.imageUrls?.map((url, idx) => (
                      <a
                        key={idx}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 underline"
                      >
                        Photo #{idx + 1}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Summary & Address */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-brand-cream bg-brand-white p-5 space-y-2 text-sm">
          <h3 className="text-xs font-bold uppercase tracking-wide text-brand-gray">
            Payment & Summary
          </h3>
          <div className="flex justify-between">
            <span className="text-brand-gray">Subtotal</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          {order.shippingFee > 0 && (
            <div className="flex justify-between">
              <span className="text-brand-gray">Shipping</span>
              <span>{formatCurrency(order.shippingFee)}</span>
            </div>
          )}
          {order.discount > 0 && (
            <div className="flex justify-between text-green-700">
              <span>Discount</span>
              <span>-{formatCurrency(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-brand-cream pt-2 font-bold">
            <span>Total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
          <p className="pt-1 text-xs text-brand-gray">
            Method: <strong className="uppercase">{order.paymentMethod}</strong> · Status:{" "}
            <strong className="capitalize">{order.paymentStatus}</strong>
            {order.paymentMethod === "card" &&
              order.flutterwave?.currency &&
              order.flutterwave.currency !== CURRENCY_CONFIG.currency &&
              ` · Gateway currency: ${order.flutterwave.currency}`}
            {order.refundedAmount > 0 &&
              ` · Refunded: ${formatCurrency(order.refundedAmount)}`}
          </p>
        </div>

        {order.shippingAddress && (
          <div className="rounded-xl border border-brand-cream bg-brand-white p-5 space-y-1.5 text-sm">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-gray">
              <MapPin size={14} className="text-brand-amber" /> Delivery Address
            </h3>
            <p className="font-semibold text-foreground">{order.shippingAddress.fullName}</p>
            <p className="text-brand-gray">
              {[
                order.shippingAddress.addressLine,
                order.shippingAddress.locality,
                order.shippingAddress.city,
                order.shippingAddress.state,
                order.shippingAddress.pincode,
                order.shippingAddress.country,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
            {order.shippingAddress.mobileNumber && (
              <p className="text-xs text-brand-gray">
                Phone: {order.shippingAddress.mobileNumber}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Items */}
      <div className="rounded-xl border border-brand-cream bg-brand-white p-5 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wide text-brand-gray">
          Items ({order.items?.length || 0})
        </h3>
        <div className="divide-y divide-brand-cream">
          {(order.items || []).map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 py-3">
              {item.image ? (
                <div className="relative h-14 w-12 overflow-hidden rounded border border-brand-cream">
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-14 w-12 items-center justify-center rounded bg-brand-cream">
                  <Package size={16} className="text-brand-gray" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{item.title}</p>
                <p className="text-xs text-brand-gray">
                  Qty: {item.quantity}
                  {item.size ? ` · Size ${item.size}` : ""}
                </p>
              </div>
              <p className="font-semibold text-foreground">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Retry Payment */}
      {showRetryPayment && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-amber/30 bg-brand-amber/10 p-4">
          <div className="flex items-center gap-2 text-sm">
            <RotateCcw size={16} className="text-brand-amber" />
            <span>Your online payment is still pending confirmation.</span>
          </div>
          <Button
            type="button"
            disabled={retryMutation.isPending}
            onClick={() => retryMutation.mutate(order._id)}
            className="bg-brand-amber text-foreground hover:bg-brand-amber/90"
          >
            {retryMutation.isPending ? "Redirecting..." : "Retry Payment"}
          </Button>
        </div>
      )}

      {/* Cancel Order */}
      {canCancelOrder(order) && (
        <div className="rounded-xl border border-brand-cream bg-brand-white p-5">
          {!showCancel ? (
            <button
              type="button"
              onClick={() => setShowCancel(true)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline"
            >
              <XCircle size={15} /> Cancel Order
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-foreground">
                Reason for cancellation (optional)
              </p>
              <Textarea
                rows={2}
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Tell us why you are cancelling..."
              />
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="destructive"
                  disabled={cancelMutation.isPending}
                  onClick={() => cancelMutation.mutate(cancelReason.trim() || undefined)}
                >
                  {cancelMutation.isPending ? "Cancelling..." : "Confirm Cancellation"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCancel(false)}
                >
                  Keep Order
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
