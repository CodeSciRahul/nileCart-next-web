import OrderDetailPage from "@/views/account/OrderDetailPage";
import AccountShell from "@/components/account/AccountShell";

export default async function OrderRescheduleRoute({ params }) {
  const { id } = await params;
  return (
    <AccountShell>
      <OrderDetailPage orderId={id} highlightReschedule />
    </AccountShell>
  );
}
