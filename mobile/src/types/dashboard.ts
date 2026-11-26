export interface RecentInvoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  totalAmount: number;
  amountPaid: number;
  status: 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  issueDate: string;
  dueDate: string;
}

export interface DashboardMetrics {
  businessId: string;
  businessName: string;
  currency: string;
  currencySymbol: string;
  totalCustomers: number;
  totalProducts: number;
  totalInvoices: number;
  totalRevenue: number;
  amountCollected: number;
  outstandingPayments: number;
  recentInvoices: RecentInvoice[];
}
