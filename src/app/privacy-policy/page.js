import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, shares, and protects your personal information across web and mobile apps.`,
  path: "/privacy-policy",
});

const HIGHLIGHTS = [
  {
    label: "Sign-In Data",
    value: "Email address & 6-digit OTP verification (no passwords stored)",
  },
  {
    label: "Profile & Checkout",
    value: "Optional profile details, avatar, saved addresses & order records",
  },
  {
    label: "Mobile Permissions",
    value: "Camera & Photos (profile avatar) and Location (address auto-fill)",
  },
  {
    label: "Your Controls",
    value: "Edit profile, manage device permissions, or delete account anytime",
  },
];

const SECTIONS = [
  {
    id: "introduction",
    heading: "1. Introduction",
    paragraphs: [
      "Nilescart respects your privacy and is committed to protecting your personal information.",
      "This Privacy Policy explains how Nilescart collects, uses, stores, processes, shares, and protects information when customers access our website (https://beta.nilescart.com), mobile applications, or associated services.",
      "We process personal information for clear, lawful purposes connected to operating your shopping account and fulfilling your orders.",
    ],
  },
  {
    id: "information-we-collect",
    heading: "2. Information We Collect",
    paragraphs: [
      "Depending on how you use Nilescart, we may collect the following categories of information:",
    ],
    subsections: [
      {
        subheading: "2.1 Personal & Profile Information",
        bullets: [
          "Email address (required for account sign-in and order notifications).",
          "Full name, 10-digit mobile number, birthday, gender, and profile photo (avatar), when provided by you.",
          "Billing and delivery addresses (recipient name, mobile number, postal/pin code, street/address line, locality, city, state/region, country, and address label such as Home, Work, or Other).",
        ],
      },
      {
        subheading: "2.2 Account Activity",
        bullets: [
          "Account identifiers and session authentication tokens.",
          "Saved addresses, wishlist items, shopping bag items, and applied coupon codes.",
          "Product ratings, reviews, and verified-purchase eligibility records.",
        ],
      },
      {
        subheading: "2.3 Transaction & Payment Metadata",
        bullets: [
          "Order numbers, purchased products and variant SKUs, quantities, pricing, discounts, and shipping fees.",
          "Payment method (Cash on Delivery or online payment via Flutterwave) and transaction verification references.",
          "Cancellation, return, exchange, and refund records.",
        ],
      },
      {
        subheading: "2.4 Device, Technical & Usage Information",
        bullets: [
          "IP address, device type, operating system, browser or app version, and diagnostic/error logs.",
          "Search queries, viewed categories and products, and wishlist/bag interactions.",
        ],
      },
      {
        subheading: "2.5 Location Information",
        bullets: [
          "Delivery postal codes and address details you enter.",
          "Precise device location on the mobile app only when you explicitly tap to auto-fill your delivery address and grant location permission.",
        ],
      },
    ],
  },
  {
    id: "how-we-collect",
    heading: "3. How We Collect Information",
    paragraphs: ["Information is collected when you:"],
    bullets: [
      "Sign up or sign in with your email address and one-time verification code (OTP).",
      "Update your profile details, upload a profile photo, or save a delivery address.",
      "Browse products, search the catalog, manage your wishlist or bag, or apply coupons.",
      "Place an order, complete an online payment through Flutterwave, or select Cash on Delivery.",
      "Submit product reviews or contact customer support.",
      "Grant optional device permissions in the Nilescart mobile app.",
    ],
  },
  {
    id: "how-we-use",
    heading: "4. How We Use Your Information",
    paragraphs: ["We use your information to:"],
    bullets: [
      "Authenticate your account via passwordless email OTP and maintain your signed-in session.",
      "Process, verify, pack, ship, and deliver your orders.",
      "Process online payments via Flutterwave, verify transaction status, and support Cash on Delivery.",
      "Manage order cancellations, 7-day returns/exchanges, and refunds.",
      "Validate and apply promotional coupons and display personalized wishlists and bags.",
      "Verify purchase eligibility for product reviews and moderate user-submitted content.",
      "Detect, prevent, and investigate fraud, unauthorized access, or security incidents.",
      "Respond to customer support inquiries and comply with legal or tax obligations.",
    ],
  },
  {
    id: "cookies-storage",
    heading: "5. Cookies and Local Storage",
    paragraphs: [
      "On the web platform, Nilescart uses browser storage and cookies/session tokens to keep you signed in, preserve your shopping bag and auth intents, remember preferences, and monitor site reliability.",
      "On the mobile app, authentication tokens are stored in encrypted device storage (Expo SecureStore). Disabling essential storage or cookies may prevent sign-in, bag sync, or checkout from functioning properly.",
    ],
  },
  {
    id: "payment-information",
    heading: "6. Payment Information",
    paragraphs: [
      "Online payments are processed through our authorized third-party payment gateway, Flutterwave (supporting credit/debit cards, bank transfers, and mobile money where enabled).",
      "Flutterwave collects and processes payment instrument details directly on their secure hosted checkout page. Nilescart stores only order and transaction reference identifiers needed to verify payment status and process refunds.",
      "Nilescart will never ask you to share banking passwords, card PINs, mobile money PINs, or email one-time verification codes (OTPs) with support staff.",
    ],
  },
  {
    id: "sharing-information",
    heading: "7. Sharing Your Information",
    paragraphs: [
      "We share relevant information only to the extent reasonably necessary for the purposes below. Nilescart does not sell your personal information.",
    ],
    subsections: [
      {
        subheading: "Sellers & Vendors",
        paragraphs: [
          "Order items, variant details, and fulfillment details needed to prepare your order and handle returns.",
        ],
      },
      {
        subheading: "Logistics & Delivery Partners",
        paragraphs: [
          "Recipient name, mobile number, and delivery address required to dispatch and deliver shipments.",
        ],
      },
      {
        subheading: "Payment Service Providers",
        paragraphs: [
          "Order totals, currency, and customer contact identifiers shared with Flutterwave to authorize, verify, or refund payments.",
        ],
      },
      {
        subheading: "Cloud & Infrastructure Providers",
        paragraphs: [
          "Hosting, database, email OTP delivery, and cloud object storage providers (such as S3-compatible media storage for avatars and catalog assets).",
        ],
      },
      {
        subheading: "Legal & Regulatory Compliance",
        paragraphs: [
          "Disclosures required to comply with valid legal requests, tax regulations, fraud prevention, or lawful business transfers.",
        ],
      },
    ],
  },
  {
    id: "communications",
    heading: "8. Transactional and Promotional Communications",
    paragraphs: [
      "We send essential transactional emails related to your account and orders, including one-time login verification codes (OTPs), order confirmations, shipping updates, and support replies.",
      "Where permitted, we may send promotional updates or offers, which you can opt out of at any time.",
    ],
  },
  {
    id: "data-security",
    heading: "9. Data Security",
    paragraphs: [
      "Nilescart uses reasonable technical and organizational safeguards to protect your data, including HTTPS/TLS transport encryption, passwordless OTP authentication, server-side payment verification, and secure token storage on mobile devices.",
      "While no online system is completely immune to risk, customers should keep their registered email account secure and never share one-time verification codes (OTPs) with others.",
    ],
  },
  {
    id: "data-retention",
    heading: "10. Data Retention",
    paragraphs: [
      "We retain personal information only for as long as needed to provide your account, fulfill orders, resolve disputes, prevent fraud, and satisfy legal, accounting, and tax obligations. When no longer required, data is securely deleted or anonymized.",
    ],
  },
  {
    id: "privacy-rights",
    heading: "11. Your Privacy Rights",
    paragraphs: ["Subject to applicable law, you may:"],
    bullets: [
      "Access and review your personal profile, saved addresses, and order history.",
      "Update or correct inaccurate profile or address information.",
      "Request deletion of your account and eligible personal data.",
      "Withdraw optional mobile device permissions at any time.",
      "Contact us regarding any privacy question or grievance.",
    ],
  },
  {
    id: "account-deletion",
    heading: "12. Account Deletion",
    paragraphs: [
      "You may permanently deactivate and delete your Nilescart account via Account -> Delete Account on the web platform (by confirming deletion) or by emailing support@nilescart.com.",
      "Once deleted, you will lose access to your saved addresses, wishlist, and profile details. Certain order, tax, and fraud-prevention records may be retained as required by applicable law.",
    ],
  },
  {
    id: "childrens-privacy",
    heading: "13. Children's Privacy",
    paragraphs: [
      "Nilescart is not intended for independent use by individuals under 18 years of age. If we become aware that personal data of a minor was provided without required guardian consent, we will take steps to remove it promptly.",
    ],
  },
  {
    id: "mobile-permissions",
    heading: "14. Mobile Application Permissions",
    paragraphs: [
      "The Nilescart mobile app requests access to device features only when you choose to use the corresponding feature:",
    ],
    bullets: [
      "Camera: Used only if you choose to take a photo to set your profile picture (avatar).",
      "Photos / Media Library: Used only if you choose an existing image from your device for your profile picture (avatar).",
      "Location (While Using the App): Used only when you tap to auto-fill your delivery address using your current location.",
      "Notifications (if enabled in future updates): Used for order and account status alerts.",
    ],
    subsections: [
      {
        subheading: "Managing Permissions",
        paragraphs: [
          "You can grant, deny, or revoke any of these permissions at any time through your iOS or Android device settings.",
        ],
      },
    ],
  },
  {
    id: "international-transfers",
    heading: "15. International Data Processing",
    paragraphs: [
      "Information may be processed and stored on cloud servers and with service providers operating across regions where Nilescart or its technology and payment partners operate, subject to appropriate safeguards.",
    ],
  },
  {
    id: "third-party-links",
    heading: "16. Third-Party Links and Services",
    paragraphs: [
      "Our Platform may redirect you to third-party services such as Flutterwave during online checkout or external sites shared via links. Those third parties operate under their own privacy policies.",
    ],
  },
  {
    id: "changes",
    heading: "17. Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our features, service providers, or legal requirements. Any updates will be posted on this page with an updated effective date.",
    ],
  },
  {
    id: "contact",
    heading: "18. Contact and Privacy Grievances",
    paragraphs: [
      "For privacy questions, data access or deletion requests, or grievances, please reach out to us:",
    ],
    details: [
      { label: "Platform", value: "Nilescart" },
      { label: "Website", value: "https://beta.nilescart.com" },
      { label: "Privacy & Support Email", value: "support@nilescart.com" },
      { label: "Customer Support Phone", value: "1800-123-4567" },
      { label: "Location", value: "Mumbai, Maharashtra, India" },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      eyebrow="Legal & Policies"
      title="Privacy Policy"
      subtitle="How Nilescart collects, uses, shares, and protects your personal information across our website and mobile app."
      effectiveDate="December 15, 2026"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      siblingLink={{
        label: "Read our Terms & Conditions",
        href: "/terms-and-conditions",
      }}
    />
  );
}
