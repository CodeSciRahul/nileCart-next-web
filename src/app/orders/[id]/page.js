import { redirect } from "next/navigation";

export default async function OrderDeepLinkRedirect({ params }) {
  const { id } = await params;
  redirect(`/account/orders/${id}`);
}
