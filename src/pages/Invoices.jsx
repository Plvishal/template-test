import { useState } from 'react';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { invoices as mockInvoices } from '../data/mockData';
import { Search, Download } from 'lucide-react';

const Invoices = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInvoices = mockInvoices.filter((invoice) =>
    invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { key: 'id', label: 'Invoice ID' },
    {
      key: 'date',
      label: 'Date',
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'dueDate',
      label: 'Due Date',
      render: (value) => new Date(value).toLocaleDateString(),
    },
    { key: 'customer', label: 'Customer' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const variants = {
          paid: 'success',
          pending: 'warning',
          overdue: 'danger',
        };
        return <Badge variant={variants[value]}>{value}</Badge>;
      },
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value) => `$${value.toFixed(2)}`,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <Button size="sm" variant="ghost">
          <Download className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Invoices</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            View and download your invoices
          </p>
        </div>
        <Button>Create Invoice</Button>
      </div>

      <Card>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search invoices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-dark-200 rounded-lg bg-white dark:bg-dark text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </Card>

      <Card padding={false}>
        <Table columns={columns} data={filteredInvoices} />
      </Card>
    </div>
  );
};

export default Invoices;
