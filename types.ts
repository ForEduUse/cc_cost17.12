
export interface Material {
  id: string;
  name: string;
  category: 'Raw Material' | 'Consumable' | 'Finishing';
  unit: string; // e.g., 'meter', 'kg', 'piece'
  costPerUnit: number;
  lastPurchaseCost?: number; // The cost of the most recently purchased batch (for LIFO/Market)
  currency: string; // e.g., 'USD', 'IDR'
  stockQuantity: number;
  reorderPoint: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  category: string;
  imageUrl?: string;
  
  // Costing
  materialsUsed: {
    materialId: string;
    quantity: number;
  }[];
  laborHours: number;
  laborRatePerHour: number;
  overheadPercentage: number; // e.g., 10 for 10%
  
  // Explicit Cost Breakdown
  materialCostPerUnit?: number;
  laborCostPerUnit?: number;
  overheadCostPerUnit?: number;
  
  // Pricing
  totalCost: number;
  targetMarginPercentage: number;
  sellingPrice: number;
  
  stockQuantity: number;
  lastUpdated: string;
}

export interface User {
  id: string;
  username: string;
  pin: string; // Stored for auth checks
  companyName?: string;
  role: 'owner' | 'admin';
  isAuthenticated: boolean;
}

export interface DashboardStats {
  totalInventoryValue: number;
  lowStockItems: number;
  productsCount: number;
  averageMargin: number;
}

export interface Customer {
  id: string;
  name: string;
  contact: string;
  email: string;
  address: string;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  items: InvoiceItem[];
  
  // Financials
  subtotal: number;
  tax: number;
  taxRate?: number; // Percentage
  discount?: number; // Calculated discount amount
  discountValue?: number; // Input value (e.g. 10)
  discountType?: 'percent' | 'fixed';
  shippingFee?: number;
  totalAmount: number;
  
  // Meta
  date: string;
  status: 'paid' | 'pending';
  paymentDate?: string;
  paymentMethod?: string; // e.g., 'Cash', 'Bank Transfer'
  notes?: string;
}

export interface PurchaseItem {
  materialId: string;
  materialName: string;
  quantity: number;
  unitCost: number;
  total: number;
}

export interface PurchaseRecord {
  id: string;
  supplier: string;
  date: string;
  items: PurchaseItem[];
  totalAmount: number;
  notes?: string;
}

export interface StockLog {
  id: string;
  itemId: string;
  itemName: string;
  type: 'in' | 'out' | 'sale' | 'manufacture' | 'adjustment' | 'purchase';
  quantity: number; // positive for in, negative for out
  date: string;
  notes?: string;
}

export interface CompanyProfile {
  name: string;
  address: string;
  phone: string;
  email: string;
  registrationNo?: string;
  logoUrl?: string;
  // Banking Info
  bankName?: string;
  accountNumber?: string;
  accountHolder?: string;
}

export interface SystemPreferences {
  currency: string;
  taxRate: number;
}
