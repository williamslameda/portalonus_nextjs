// app/(DashboardLayout)/dashboard/page.tsx
import CardBox from '@/app/components/shared/CardBox';
import StatusPieChart from '../../components/StatusPieChart';
import TransactionsTable from '../../components/TransactionsTable';
import { useDashboardData } from '@/hooks/useDashboardData';

const Dashboard = () => {
  const { data, isLoading } = useDashboardData();

  const mockData = {
  quotes: [ 
   {
      "idQuote": 1067,
      "idQuoteCertificate": null,
      "categoryGoodDescription": "Electronics",
      "providerName": "DAC World Class SA",
      "customerName": "Company D",
      "insuredName": "Charlie Davis",
      "shippingDateFec": "2025-11-06",
      "status": "Pending issue",
      "totalQuote": 439.94,
      "premium": 48.57,
      "currencySymbol": "$",
      "guidQuote": "guid-65212",
      "quoteSuccessLastOF": false,
      "quoteCountMatchesLastOF": 0,
      "quoteCertSuccessLastOF": null,
      "quoteCertCountMatchesLastOF": 5,
      "updatedIssuedCertificate": false,
      "idNetwork": null,
      "insuranceTypeDescription": "Type A Type",
      "shippingMethodDescription": "Air Method",
      "descriptionDetailsOfGood": "Description of items",
      "creationDateFec": "2025-10-28",
      "userCreationName": "User3",
      "userCreationEmail": "user3@example.com",
      "generateDateCertificateFec": null,
      "userCreationNameCertficate": null,
      "userCreationEmailCertficate": null,
      "disableDateCertificateFec": null,
      "providerAllowEmitCertficate": 0
    },
   
  ],
  status_counts: {
    "Pending issue": 2,
    "Issued": 1,
    "Invoiced": 1,
    "Audited": 6,
    "Expired": 0,
    "Void": 1,
    "Draft": 4
  }
};
  if (isLoading) return <p>Loading...</p>;

  // Procesa data para chart (ej: count by status)
  const chartData = [
    { name: 'Pending issue', value: data.pendingCount },
    { name: 'Issued', value: data.issuedCount },
    // ... otros statuses
  ];

  return (
    <div className="flex space-x-4">
      <CardBox className="w-1/4">
        <h5 className="card-title">Status Statistics</h5>
        <StatusPieChart data={chartData} />
      </CardBox>
      <CardBox className="w-3/4">
        <h5 className="card-title">Transactions</h5>
        <TransactionsTable data={data.transactions} />
      </CardBox>
    </div>
  );
};

export default Dashboard;