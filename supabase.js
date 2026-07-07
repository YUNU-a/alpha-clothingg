export const metadata = { title: 'Privacy Policy', description: 'How Alpha Clothing collects, uses, and protects your personal data, in line with the Digital Personal Data Protection Act, 2023 (India).' };

export default function PrivacyPolicy() {
  return (
    <div className="legal mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1>Privacy Policy</h1>
      <p><em>Last updated: July 2026</em></p>
      <p>Alpha Clothing ("we", "our", "us") operates this website. This policy explains what personal data we collect, why we collect it, and the choices you have. We process personal data in accordance with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 (India).</p>

      <h2>1. Information we collect</h2>
      <ul>
        <li><strong>Account data:</strong> name, email address, and password (stored in encrypted form) when you create an account.</li>
        <li><strong>Order data:</strong> shipping name, address, phone number, email, and details of the products you purchase.</li>
        <li><strong>Payment data:</strong> payments are processed by Razorpay. We never see or store your full card number, CVV, or UPI PIN. We store only the payment reference IDs needed to service your order.</li>
        <li><strong>Usage data:</strong> pages viewed, device type, and approximate location derived from IP, collected through cookies (see our Cookie Policy).</li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To process, ship, and provide updates about your orders.</li>
        <li>To manage your account and provide customer support.</li>
        <li>To prevent fraud and secure our website.</li>
        <li>To send order notifications, and — only with your consent — offers and new-drop alerts. You can opt out anytime.</li>
        <li>To improve our products, website, and shopping experience.</li>
      </ul>

      <h2>3. Sharing of information</h2>
      <p>We never sell your personal data. We share it only with service providers who need it to serve you: our payment gateway (Razorpay), courier and logistics partners (for delivery), our database and hosting providers (Supabase, Vercel), and authorities where required by law.</p>

      <h2>4. Data retention</h2>
      <p>We keep order and invoice records as required by Indian tax law (typically 8 years). Account data is retained until you delete your account. You may request deletion of your account and associated personal data by emailing us.</p>

      <h2>5. Your rights</h2>
      <p>Under the DPDP Act, 2023 you have the right to access a summary of your personal data, correct inaccurate data, request erasure, nominate a representative, and lodge a grievance. To exercise any right, contact us at <strong>support@alphaclothing.in</strong>. We respond within 30 days.</p>

      <h2>6. Security</h2>
      <p>Data is transmitted over HTTPS/TLS encryption and stored with our database provider using industry-standard safeguards, including row-level access controls. No method of transmission is 100% secure, but we work to protect your data using reasonable security practices as prescribed under Indian law.</p>

      <h2>7. Children</h2>
      <p>Our services are intended for users aged 18 and above. We do not knowingly collect data from children.</p>

      <h2>8. Changes & contact</h2>
      <p>We may update this policy from time to time; the "last updated" date will change accordingly. Questions or grievances: Grievance Officer, Alpha Clothing, [Your address], India — support@alphaclothing.in.</p>
    </div>
  );
}
