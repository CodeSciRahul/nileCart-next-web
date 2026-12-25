import OrderDetailPage from "@/views/account/OrderDetailPage";

export default async function AccountOrderDetailRoute({ params }) {
  const { id } = await params;
  return <OrderDetailPage orderId={id} />;
}
