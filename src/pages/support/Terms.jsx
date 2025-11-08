import Card from '../../components/common/Card';

const Terms = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Terms of Service</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Last updated: January 2024
        </p>
      </div>

      <Card>
        <div className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            1. Agreement to Terms
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            By accessing or using our service, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you may not use our service.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            2. Use License
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Permission is granted to temporarily download one copy of the materials on our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-6 space-y-2">
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose</li>
            <li>Attempt to reverse engineer any software contained on the website</li>
            <li>Remove any copyright or other proprietary notations from the materials</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            3. User Accounts
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            4. Privacy Policy
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your use of our service is also governed by our Privacy Policy. Please review our Privacy Policy, which also governs the site and informs users of our data collection practices.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            5. Termination
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            6. Limitation of Liability
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            In no event shall our company, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            7. Changes to Terms
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            8. Contact Us
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            If you have any questions about these Terms, please contact us at support@example.com
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Terms;
