export const metadata = { title: 'Cancellation & Refund Policy', description: 'Alpha Clothing 7-day return, size exchange, cancellation and refund policy.' };

export default function Refunds() {
  return (
    <div className="legal mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1>Cancellation &amp; Refund Policy</h1>
      <p><em>Last updated: July 2026</em></p>
      <h2>1. Order cancellation</h2>
      <p>You can cancel an order any time <strong>before it is shipped</strong> by emailing support@alphaclothing.in with your order number. Once shipped, the order follows the return process below.</p>
      <h2>2. Returns & exchanges (7 days)</h2>
      <ul>
        <li>Raise a return or size-exchange request within <strong>7 days of delivery</strong>.</li>
        <li>Items must be unworn, unwashed, with original tags and packaging intact.</li>
        <li>Items purchased on clearance/final-sale are not returnable unless defective.</li>
        <li>For hygiene reasons, products that show signs of use cannot be accepted.</li>
      </ul>
      <h2>3. Defective or wrong items</h2>
      <p>If you receive a damaged, defective, or incorrect product, share photos with us within 48 hours of delivery and we will arrange a free replacement or full refund, including shipping.</p>
      <h2>4. Refund timelines</h2>
      <ul>
        <li>Once your return passes quality check, refunds are initiated within 3 business days.</li>
        <li>Refunds go to the original payment method via Razorpay and typically reflect within <strong>5–7 business days</strong>, depending on your bank.</li>
      </ul>
      <h2>5. How to start a return</h2>
      <p>Email support@alphaclothing.in with your order number and reason, or WhatsApp us. We'll arrange a reverse pickup where serviceable; otherwise we'll share a self-ship address and reimburse reasonable courier costs for defective items.</p>
    </div>
  );
}
