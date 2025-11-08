import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { downloads as mockDownloads } from '../data/mockData';
import { Download, FileText, Archive, File } from 'lucide-react';

const Downloads = () => {
  const getFileIcon = (type) => {
    switch (type.toUpperCase()) {
      case 'PDF':
        return <FileText className="w-5 h-5 text-red-500" />;
      case 'ZIP':
        return <Archive className="w-5 h-5 text-yellow-500" />;
      case 'EXE':
        return <File className="w-5 h-5 text-blue-500" />;
      default:
        return <File className="w-5 h-5 text-gray-500" />;
    }
  };

  const columns = [
    {
      key: 'type',
      label: 'Type',
      render: (value) => getFileIcon(value),
    },
    { key: 'name', label: 'File Name' },
    {
      key: 'category',
      label: 'Category',
      render: (value) => <Badge>{value}</Badge>,
    },
    { key: 'size', label: 'Size' },
    {
      key: 'date',
      label: 'Date',
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <Button size="sm" variant="primary">
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Downloads</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Access your purchased files and resources
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-4">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Documentation</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockDownloads.filter((d) => d.category === 'Documentation').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-4">
              <File className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Software</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockDownloads.filter((d) => d.category === 'Software').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-4">
              <Archive className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Source Code</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockDownloads.filter((d) => d.category === 'Source Code').length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card padding={false}>
        <Table columns={columns} data={mockDownloads} />
      </Card>
    </div>
  );
};

export default Downloads;
