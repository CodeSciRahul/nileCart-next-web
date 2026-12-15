import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: `Customer Terms and Conditions for ${SITE.name} — account registration, orders, payments, shipping, cancellations, and 7-day returns.`,
  path: "/terms-and-conditions",
});

const HIGHLIGHTS = [
  {
    label: "Account Sign-In",
    value: "Passwordless 6-digit email OTP verification",
  },
  {
    label: "Payments",
    value: "Flutterwave online checkout (card, bank transfer, mobile money) & COD",
  },
  {
    label: "Shipping",
    value: "Estimated 2–7 business days delivery; free shipping on qualifying orders",
  },
  {
    label: "Returns & Cancellations",
    value: "7-day doorstep returns & exchanges; cancel eligible orders pre-dispatch",
  },
];

const SECTIONS = [
  {
    id: "introduction",
    heading: "1. Introduction",
    paragraphs: [
      "Welcome to Nilescart, an online fashion and lifestyle e-commerce platform that enables customers to discover, browse, purchase, and receive products offered by curated sellers, brands, and merchants.",
      "These Terms and Conditions govern your access to and use of the Nilescart website, mobile applications, and associated services, collectively referred to as the “Platform.”",
      "By registering, signing in, accessing, or using the Platform, you agree to these Terms and Conditions. If you do not agree, please discontinue your use of the Platform.",
    ],
  },
  {
    id: "definitions",
    heading: "2. Definitions",
    bullets: [
      "Nilescart, We, Our, or Us: Refers to the entity operating the Nilescart Platform.",
      "Customer, User, You, or Your: Refers to any individual accessing, browsing, or purchasing products through the Platform.",
      "Seller or Vendor: Refers to any merchant, brand, or business offering products for sale on the Platform.",
      "Products: Refers to apparel, footwear, accessories, beauty, home, and lifestyle goods made available for purchase.",
      "Order: Refers to a purchase request submitted by a customer through the Platform.",
    ],
  },
  {
    id: "eligibility",
    heading: "3. Eligibility",
    paragraphs: [
      "To independently register and make purchases on Nilescart, you must:",
    ],
    bullets: [
      "Be at least 18 years of age.",
      "Be legally capable of entering into a binding agreement.",
      "Provide accurate, complete, and up-to-date contact and delivery information.",
      "Comply with all applicable laws and regulations.",
    ],
    subsections: [
      {
        subheading: "Supervised Use",
        paragraphs: [
          "Individuals under 18 may use the Platform only through or under the supervision of a parent or lawful guardian, subject to applicable law.",
        ],
      },
    ],
  },
  {
    id: "account-registration",
    heading: "4. Account Registration and Security",
    paragraphs: [
      "Nilescart uses passwordless email verification. Creating an account or signing in requires entering your email address and verifying a 6-digit one-time verification code (OTP) sent to that email.",
      "You are responsible for:",
    ],
    bullets: [
      "Maintaining the security of your registered email account and never sharing one-time verification codes (OTPs) with anyone.",
      "Providing accurate personal, mobile, and delivery address details.",
      "Protecting your devices against unauthorized access while signed in.",
      "Promptly notifying Nilescart at support@nilescart.com of suspicious or unauthorized activity.",
    ],
  },
  {
    id: "marketplace-role",
    heading: "5. Marketplace Role",
    paragraphs: [
      "Nilescart operates as an online fashion marketplace connecting customers with independent sellers and curated brands.",
      "Unless specifically identified as the seller of a product, Nilescart facilitates discovery, order placement, payment collection, and customer support coordination between customers and sellers.",
      "Sellers are responsible for the authenticity, quality, sizing accuracy, safety, and legal compliance of their products, while Nilescart remains responsible for its own Platform services under applicable consumer laws.",
    ],
  },
  {
    id: "product-information",
    heading: "6. Product Information and Availability",
    paragraphs: [
      "We strive to provide accurate product descriptions, images, size details, variant options, pricing, and stock availability.",
    ],
    bullets: [
      "Product colors may vary slightly depending on your screen calibration and lighting.",
      "Inventory and variant availability (size, color, SKU) may change in real time until order confirmation.",
      "Product details and pricing may be updated or corrected prior to purchase.",
      "Images may include illustrative styling accessories that are not part of the purchased item unless stated.",
    ],
  },
  {
    id: "pricing-payments",
    heading: "7. Pricing and Payments",
    paragraphs: [
      "Product prices are displayed in the store's active currency configured for your checkout and are verified authoritatively on our servers before order confirmation.",
      "Applicable shipping fees, coupon discounts, and order totals are clearly shown in your shopping bag and checkout summary before you place an order.",
      "Supported payment methods include:",
    ],
    bullets: [
      "Online Checkout via Flutterwave: Credit and debit cards, bank transfers, and mobile money where enabled for your currency and region.",
      "Cash on Delivery (COD): Available for eligible orders and delivery locations, payable upon delivery.",
    ],
    subsections: [
      {
        subheading: "Online Payment Verification",
        paragraphs: [
          "For online payments, your order is created before payment redirect and verified directly with the payment gateway on our server before confirmation. If payment fails or is cancelled, reserved inventory is released automatically and you may retry payment from your Order Details page where supported.",
          "Customers must use payment instruments they are legally authorized to use.",
        ],
      },
    ],
  },
  {
    id: "orders-confirmation",
    heading: "8. Orders and Order Confirmation",
    paragraphs: [
      "Placing an order constitutes a request to purchase the selected products. Final confirmation is subject to:",
    ],
    bullets: [
      "Real-time product and variant stock availability.",
      "Successful payment authorization (for online payments) or COD eligibility.",
      "Seller confirmation and delivery address serviceability.",
      "Fraud prevention and verification checks.",
    ],
    subsections: [
      {
        subheading: "Unfulfilled Orders",
        paragraphs: [
          "If an order cannot be fulfilled after payment has been collected, you will be notified promptly and any amount collected for the unfulfilled items will be refunded in accordance with applicable law.",
        ],
      },
    ],
  },
  {
    id: "shipping-delivery",
    heading: "9. Shipping and Delivery",
    paragraphs: [
      "Products are delivered through sellers or authorized logistics partners. Standard estimated delivery is typically 2–7 business days depending on your delivery address and courier serviceability.",
      "Free standard shipping may apply to qualifying orders meeting the store's free-shipping threshold displayed in your bag and checkout summary.",
      "Delivery timelines are estimates and may occasionally be affected by weather conditions, public holidays, customs/regional checks, or carrier disruptions. Customers must provide accurate recipient names, 10-digit mobile numbers, and complete delivery addresses.",
    ],
  },
  {
    id: "order-cancellation",
    heading: "10. Order Cancellation",
    paragraphs: [
      "Customers may request order cancellation directly from the Order Details page while an order is in Placed or Confirmed status (subject to payment rules for completed card/online transactions) prior to packing and dispatch.",
      "Once an order has been packed, shipped, or marked out for delivery, in-app cancellation is unavailable and post-delivery return options apply where eligible.",
      "Nilescart or the seller may cancel an order due to stock unavailability, failed payment verification, incomplete address details, or suspected fraud, with any pre-paid amount refunded to the original payment method.",
    ],
  },
  {
    id: "returns-refunds",
    heading: "11. Returns, Refunds, and Exchanges",
    paragraphs: [
      "Nilescart offers a 7-day doorstep return and exchange window from the date of delivery for eligible items, subject to product-specific conditions disclosed before purchase.",
      "Customers may be eligible for a return, exchange, or refund where:",
    ],
    bullets: [
      "The product arrives defective, damaged, or incomplete.",
      "An incorrect item, size, or variant was delivered.",
      "The delivered product is materially different from its listing description.",
      "A size or fit exchange is requested within 7 days of delivery for eligible apparel.",
    ],
    subsections: [
      {
        subheading: "Return Conditions & Exceptions",
        paragraphs: [
          "Returned items must be unused, unwashed, and accompanied by original tags, labels, and packaging. Certain hygiene-sensitive, beauty, or customized items may not qualify for change-of-mind returns, though statutory rights for defective, damaged, or misdescribed goods always apply.",
          "Approved refunds are processed to the original payment method (or an agreed lawful refund method for Cash on Delivery orders).",
        ],
      },
    ],
  },
  {
    id: "coupons-promotions",
    heading: "12. Discounts, Coupons, and Promotional Offers",
    paragraphs: [
      "Nilescart may offer promotional codes, coupons, and seasonal discounts. Each coupon is subject to server-side validation and may carry validity windows, minimum order value requirements, category/product restrictions, or per-user usage limits.",
      "Promotional misuse, duplicate-account abuse, or artificial transactions are prohibited and may result in coupon revocation or order cancellation.",
    ],
  },
  {
    id: "customer-responsibilities",
    heading: "13. Customer Responsibilities",
    paragraphs: ["When using Nilescart, customers must not:"],
    bullets: [
      "Submit false, incomplete, or misleading account, address, or payment information.",
      "Engage in fraudulent transactions or misuse return, refund, or coupon facilities.",
      "Upload unlawful, defamatory, offensive, or infringing content.",
      "Attempt unauthorized access to Platform systems, APIs, or other customer accounts.",
      "Use automated scripts or bots to scrape, manipulate inventory, or place orders.",
      "Impersonate another individual or business entity.",
    ],
  },
  {
    id: "reviews-content",
    heading: "14. Ratings, Reviews, and User Content",
    paragraphs: [
      "Eligible customers who have purchased a product may submit ratings and reviews (which may be labeled as verified purchases). Reviews must reflect genuine, lawful, and respectful feedback.",
      "By submitting reviews or other content, you grant Nilescart a non-exclusive, royalty-free license to display and use that content in connection with operating and promoting the Platform, subject to our Privacy Policy.",
      "Nilescart reserves the right to moderate or remove fraudulent, abusive, spam, or unlawful content.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "15. Intellectual Property Rights",
    paragraphs: [
      "The Nilescart name, logo, editorial layouts, software, graphics, and original content are owned by Nilescart or its licensors. You may not copy, distribute, modify, or commercially exploit Platform content without prior written permission.",
      "Third-party brand names, trademarks, and product imagery remain the property of their respective owners.",
    ],
  },
  {
    id: "third-party-services",
    heading: "16. Third-Party Services",
    paragraphs: [
      "The Platform integrates with third-party providers including Flutterwave (for online payments), cloud media hosting, and logistics partners. Use of those services may also be subject to the respective provider's terms and privacy policies.",
    ],
  },
  {
    id: "limitation-liability",
    heading: "17. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Nilescart shall not be liable for indirect, incidental, or consequential damages arising solely from circumstances outside its reasonable control.",
      "Nothing in these Terms excludes or limits liability for fraud, gross negligence where liability cannot be excluded by law, or statutory consumer protection rights.",
    ],
  },
  {
    id: "suspension-termination",
    heading: "18. Account Suspension and Termination",
    paragraphs: [
      "Nilescart may restrict, suspend, or terminate account access where there is reasonable evidence of fraud, security threats, repeated policy abuse, unlawful transactions, or violations of these Terms.",
      "Account suspension or deletion does not remove existing lawful payment, refund, or statutory obligations.",
    ],
  },
  {
    id: "privacy-reference",
    heading: "19. Privacy and Data Protection",
    paragraphs: [
      "Personal information is collected, used, and safeguarded in accordance with the Nilescart Privacy Policy (/privacy-policy) and applicable data protection laws.",
    ],
  },
  {
    id: "force-majeure",
    heading: "20. Force Majeure",
    paragraphs: [
      "Nilescart is not liable for delays or failures caused by events beyond its reasonable control, including natural disasters, government restrictions, network outages, or widespread logistics disruptions, without prejudice to statutory refund rights.",
    ],
  },
  {
    id: "governing-law",
    heading: "21. Governing Law and Dispute Resolution",
    paragraphs: [
      "These Terms shall be governed by applicable laws, including the laws of India where Nilescart is headquartered, without limiting mandatory consumer protection rights applicable in your jurisdiction.",
      "Customers are encouraged to contact Nilescart Customer Support first so we can resolve concerns promptly and amicably.",
    ],
  },
  {
    id: "changes",
    heading: "22. Changes to These Terms",
    paragraphs: [
      "Nilescart may update these Terms and Conditions periodically to reflect updates to Platform features, payment providers, or legal requirements. Updated Terms will be published on this page with a revised effective date.",
    ],
  },
  {
    id: "contact",
    heading: "23. Customer Support and Grievance Redressal",
    paragraphs: [
      "For questions, order support, returns, or complaints, please contact us using the official channels below. Customer complaints are acknowledged within 48 hours and addressed within applicable legal timelines.",
    ],
    details: [
      { label: "Platform", value: "Nilescart" },
      { label: "Website", value: "https://beta.nilescart.com" },
      { label: "Support & Grievance Email", value: "support@nilescart.com" },
      { label: "Customer Support Phone", value: "1800-123-4567" },
      { label: "Location", value: "Mumbai, Maharashtra, India" },
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentPage
      eyebrow="Legal & Policies"
      title="Terms & Conditions"
      subtitle="The rules and commitments governing your account, purchases, payments, deliveries, cancellations, and returns on Nilescart."
      effectiveDate="December 15, 2026"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      siblingLink={{
        label: "Read our Privacy Policy",
        href: "/privacy-policy",
      }}
    />
  );
}
