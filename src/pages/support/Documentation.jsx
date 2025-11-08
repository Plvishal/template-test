import Card from '../../components/common/Card';
import { Book, ExternalLink } from 'lucide-react';

const Documentation = () => {
  const docs = [
    {
      title: 'Getting Started',
      description: 'Learn the basics and get up and running quickly',
      link: '#',
    },
    {
      title: 'API Reference',
      description: 'Complete API documentation and examples',
      link: '#',
    },
    {
      title: 'Integration Guides',
      description: 'Step-by-step integration tutorials',
      link: '#',
    },
    {
      title: 'Best Practices',
      description: 'Tips and tricks for optimal usage',
      link: '#',
    },
    {
      title: 'Troubleshooting',
      description: 'Common issues and solutions',
      link: '#',
    },
    {
      title: 'FAQs',
      description: 'Frequently asked questions',
      link: '#',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Documentation</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Everything you need to know about using our platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {docs.map((doc, index) => (
          <Card key={index} hover className="group cursor-pointer">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <Book className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {doc.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{doc.description}</p>
                <a
                  href={doc.link}
                  className="inline-flex items-center mt-3 text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400"
                >
                  Read more
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="text-center py-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Need More Help?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <button className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            Contact Support
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Documentation;
