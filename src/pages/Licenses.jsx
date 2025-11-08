import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { licenses as mockLicenses } from '../data/mockData';
import { Key, RefreshCw } from 'lucide-react';

const Licenses = () => {
  const columns = [
    { key: 'id', label: 'License ID' },
    { key: 'product', label: 'Product' },
    {
      key: 'purchaseDate',
      label: 'Purchase Date',
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'expiryDate',
      label: 'Expiry Date',
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const variants = {
          active: 'success',
          expiring: 'warning',
          expired: 'danger',
        };
        return <Badge variant={variants[value]}>{value}</Badge>;
      },
    },
    { key: 'seats', label: 'Seats' },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <Button size="sm" variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Renew
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Licenses</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your software licenses
          </p>
        </div>
        <Button>Purchase License</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-4">
              <Key className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Licenses</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockLicenses.filter((l) => l.status === 'active').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center mr-4">
              <Key className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Expiring Soon</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockLicenses.filter((l) => l.status === 'expiring').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-4">
              <Key className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Seats</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockLicenses.reduce((acc, l) => acc + l.seats, 0)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card padding={false}>
        <Table columns={columns} data={mockLicenses} />
      </Card>
    </div>
  );
};

export default Licenses;
