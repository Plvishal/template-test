import Card from '../../components/common/Card';

const RefundPolicy = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Refund Policy</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Last updated: January 2024
        </p>
      </div>

      <Card>
        <div className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Our Refund Policy
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We want you to be completely satisfied with your purchase. If you're not happy with your order, we're here to help.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            30-Day Money-Back Guarantee
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You have 30 days from the date of purchase to request a full refund. To be eligible for a refund, you must meet the following conditions:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-6 space-y-2">
            <li>The request must be made within 30 days of purchase</li>
            <li>You must provide a valid reason for the refund</li>
            <li>The product must not have been extensively used or modified</li>
            <li>You must return all provided materials and documentation</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            How to Request a Refund
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            To request a refund, please follow these steps:
          </p>
          <ol className="list-decimal list-inside text-gray-600 dark:text-gray-400 mb-6 space-y-2">
            <li>Contact our support team at refunds@example.com</li>
            <li>Include your order number and reason for refund</li>
            <li>Wait for confirmation from our team (usually within 24 hours)</li>
            <li>Follow any additional instructions provided</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Processing Time
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Once we receive your refund request and approve it, we will initiate a refund to your original method of payment. You will receive the credit within a certain amount of days, depending on your card issuer's policies.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Non-Refundable Items
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Certain items are exempt from being refunded:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-6 space-y-2">
            <li>Gift cards</li>
            <li>Downloadable software products after 30 days</li>
            <li>Custom or personalized orders</li>
            <li>Products purchased on special promotion (unless otherwise stated)</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Partial Refunds
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            In certain situations, only partial refunds may be granted:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-6 space-y-2">
            <li>Products with obvious signs of extensive use</li>
            <li>Products that are damaged but not due to our error</li>
            <li>Products returned more than 30 days after delivery</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Late or Missing Refunds
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            If you haven't received a refund yet, first check your bank account again. Then contact your credit card company, as it may take some time before your refund is officially posted.
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            If you've done all of this and still have not received your refund, please contact us at refunds@example.com
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            If you have any questions about our refund policy, please contact us at support@example.com
          </p>
        </div>
      </Card>
    </div>
  );
};

export default RefundPolicy;
