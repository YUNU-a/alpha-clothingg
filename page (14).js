export const metadata = { title: 'Shipping Policy', description: 'Alpha Clothing shipping timelines, charges, and delivery coverage across India.' };

export default function Shipping() {
  return (
    <div className="legal mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1>Shipping Policy</h1>
      <p><em>Last updated: July 2026</em></p>
      <h2>1. Where we ship</h2>
      <p>We currently ship across India to all serviceable pincodes via our courier partners.</p>
      <h2>2. Charges</h2>
      <ul>
        <li>Orders of ₹999 and above: <strong>free shipping</strong>.</li>
        <li>Orders below ₹999: flat ₹79 shipping fee, shown at checkout before payment.</li>
      </ul>
      <h2>3. Timelines</h2>
      <ul>
        <li>Orders are dispatched within 24–48 business hours of payment confirmation.</li>
        <li>Delivery typically takes 3–7 business days for metros and 5–10 business days for other locations.</li>
        <li>You will receive tracking details by email once your order ships.</li>
      </ul>
      <h2>4. Delays & issues</h2>
      <p>Timelines are estimates and can be affected by weather, strikes, or courier delays. If your order hasn't arrived within 10 business days of dispatch, write to support@alphaclothing.in with your order number and we'll resolve it on priority.</p>
      <h2>5. Incorrect address</h2>
      <p>Please double-check your address and phone number at checkout. Orders returned to us due to incorrect/unreachable addresses can be re-shipped; a re-shipping fee may apply.</p>
    </div>
  );
}
