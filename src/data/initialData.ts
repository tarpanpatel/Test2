import {
  Guest,
  BillingReceipt,
  MenuItem,
  Order,
  InventoryItem,
  Requisition,
  PettyCashEntry,
  StaffMember,
  AttendanceRecord,
  AuditLog,
  UserAccount,
  PayeeEntity
} from '../types';

export const INITIAL_GUESTS: Guest[] = [
  {
    id: 'g-10',
    guestName: 'Resident Group 10',
    phoneNumber: '8888888',
    checkinDate: '2026-07-20',
    expectedCheckout: '2026-07-21',
    roomNumber: 'Villa 101',
    status: 'Active',
    notes: 'Jain Food requested'
  },
  {
    id: 'g-8',
    guestName: 'Upcoming Group (Jain Food)',
    phoneNumber: '8888888',
    checkinDate: '2026-07-17',
    expectedCheckout: '2026-07-18',
    roomNumber: 'Villa 102',
    status: 'Booked',
    notes: 'Special Jain Menu Arrangements'
  },
  {
    id: 'g-7',
    guestName: 'Current Active Guest',
    phoneNumber: '9777777777',
    checkinDate: '2026-07-16',
    expectedCheckout: '2026-07-17',
    checkoutDate: '2026-07-16',
    roomNumber: 'Royal Cottage 1',
    status: 'CheckedOut',
    notes: 'Decoration Fees & Discount Rebate applied'
  },
  {
    id: 'g-6',
    guestName: 'Joshi Group',
    phoneNumber: '9666666666',
    checkinDate: '2026-07-15',
    expectedCheckout: '2026-07-16',
    checkoutDate: '2026-07-16',
    roomNumber: 'Villa 103',
    status: 'CheckedOut',
    notes: 'Settled'
  },
  {
    id: 'g-5',
    guestName: 'Singh Group',
    phoneNumber: '9555555555',
    checkinDate: '2026-07-14',
    expectedCheckout: '2026-07-15',
    checkoutDate: '2026-07-15',
    roomNumber: 'Villa 104',
    status: 'CheckedOut',
    notes: 'Settled'
  },
  {
    id: 'g-4',
    guestName: 'Mishra Group',
    phoneNumber: '9444444444',
    checkinDate: '2026-07-13',
    expectedCheckout: '2026-07-14',
    checkoutDate: '2026-07-14',
    roomNumber: 'Villa 102',
    status: 'CheckedOut',
    notes: 'Settled'
  },
  {
    id: 'g-3',
    guestName: 'Mehta Group',
    phoneNumber: '9333333333',
    checkinDate: '2026-07-12',
    expectedCheckout: '2026-07-13',
    checkoutDate: '2026-07-13',
    roomNumber: 'Villa 101',
    status: 'CheckedOut',
    notes: 'Settled'
  },
  {
    id: 'g-2',
    guestName: 'Verma Group',
    phoneNumber: '9222222222',
    checkinDate: '2026-07-11',
    expectedCheckout: '2026-07-12',
    checkoutDate: '2026-07-12',
    roomNumber: 'Cottage 2',
    status: 'CheckedOut',
    notes: 'Settled'
  },
  {
    id: 'g-1',
    guestName: 'Sharma Group',
    phoneNumber: '9111111111',
    checkinDate: '2026-07-10',
    expectedCheckout: '2026-07-11',
    checkoutDate: '2026-07-11',
    roomNumber: 'Cottage 1',
    status: 'CheckedOut',
    notes: 'Settled'
  }
];

export const INITIAL_RECEIPTS: BillingReceipt[] = [
  {
    id: 'REC-2026-007',
    guestId: 'g-7',
    guestName: 'Current Active Guest',
    roomNumber: 'Royal Cottage 1',
    checkinDate: '2026-07-16',
    checkoutDate: '2026-07-16',
    roomRatePerNight: 17000,
    nightsCount: 1,
    roomTotal: 17000,
    kitchenTotal: 6414,
    miscTotal: 1900,
    discount: 200,
    grandTotal: 25114,
    status: 'Paid',
    paidAt: '2026-07-16 12:59 PM',
    paymentMethod: 'UPI'
  },
  {
    id: 'REC-2026-006',
    guestId: 'g-6',
    guestName: 'Joshi Group',
    roomNumber: 'Villa 103',
    checkinDate: '2026-07-15',
    checkoutDate: '2026-07-16',
    roomRatePerNight: 13500,
    nightsCount: 1,
    roomTotal: 13500,
    kitchenTotal: 347,
    miscTotal: 0,
    discount: 0,
    grandTotal: 13847,
    status: 'Paid',
    paidAt: '2026-07-16 11:00 AM',
    paymentMethod: 'Cash'
  }
];

// Complete 74 Menu Items imported from the SQL Database
export const INITIAL_MENU: MenuItem[] = [
  // Starters
  { id: 'm-1', name: 'Paneer Tikka (8-10pcs)', category: 'Starters', price: 249, available: true },
  { id: 'm-2', name: 'Paneer Pakoda (10pcs)', category: 'Starters', price: 195, available: true },
  { id: 'm-3', name: 'Pyaz Pakoda (10pcs)', category: 'Starters', price: 149, available: true },
  { id: 'm-4', name: 'Aloo Pakoda (6-8pcs)', category: 'Starters', price: 149, available: true },
  { id: 'm-5', name: 'Mix-Veg Pakoda (12pcs)', category: 'Starters', price: 198, available: true },
  { id: 'm-6', name: 'Kabuli Chana Chaat', category: 'Starters', price: 149, available: true },
  { id: 'm-7', name: 'Kaala Chana Chaat', category: 'Starters', price: 149, available: true },
  { id: 'm-8', name: 'Peanut Masala', category: 'Starters', price: 125, available: true },
  { id: 'm-9', name: 'Pani Puri (8)', category: 'Starters', price: 49, available: true },
  { id: 'm-10', name: 'French Fries Regular', category: 'Starters', price: 149, available: true },
  { id: 'm-11', name: 'French Fries Peri-Peri', category: 'Starters', price: 179, available: true },
  { id: 'm-12', name: 'Chicken Tikka', category: 'Starters', price: 359, available: true },
  { id: 'm-13', name: 'Chicken Seekh Kebab', category: 'Starters', price: 289, available: true },
  { id: 'm-14', name: 'Mutton Seekh Kebab', category: 'Starters', price: 389, available: true },
  { id: 'm-15', name: 'Roasted Papad', category: 'Starters', price: 30, available: true },
  { id: 'm-16', name: 'Fried Papad', category: 'Starters', price: 40, available: true },
  { id: 'm-17', name: 'Masala Papad', category: 'Starters', price: 49, available: true },
  { id: 'm-74', name: 'Laal Maans', category: 'Starters', price: 800, available: true },

  // Chinese
  { id: 'm-18', name: 'Chow mein', category: 'Chinese', price: 149, available: true },
  { id: 'm-19', name: 'Veg Spring roll (6-8pcs)', category: 'Chinese', price: 149, available: true },
  { id: 'm-20', name: 'Chilly Paneer (8-10pcs)', category: 'Chinese', price: 249, available: true },
  { id: 'm-21', name: 'Chilly Potatoes (8-10pcs)', category: 'Chinese', price: 198, available: true },
  { id: 'm-22', name: 'Sweet Corn Chaat', category: 'Chinese', price: 198, available: true },
  { id: 'm-23', name: 'Maggie Regular', category: 'Chinese', price: 98, available: true },
  { id: 'm-24', name: 'Masala Maggie', category: 'Chinese', price: 149, available: true },
  { id: 'm-25', name: 'Chinese Pakoda (6-8pcs)', category: 'Chinese', price: 169, available: true },

  // Pizza & Sandwich
  { id: 'm-26', name: 'OTC Pizza', category: 'Pizza & Sandwich', price: 198, available: true },
  { id: 'm-27', name: 'Paneer Pizza', category: 'Pizza & Sandwich', price: 298, available: true },
  { id: 'm-28', name: 'Cheese Corn Pizza', category: 'Pizza & Sandwich', price: 298, available: true },
  { id: 'm-29', name: 'Veg Grilled Sandwich', category: 'Pizza & Sandwich', price: 149, available: true },
  { id: 'm-30', name: 'Cheese Grilled Sandwich', category: 'Pizza & Sandwich', price: 198, available: true },
  { id: 'm-31', name: 'Cheesy Garlic Bread (6pcs)', category: 'Pizza & Sandwich', price: 149, available: true },

  // Main Course
  { id: 'm-32', name: 'Shahi Paneer', category: 'Main Course', price: 285, available: true },
  { id: 'm-33', name: 'Kadhai Paneer', category: 'Main Course', price: 285, available: true },
  { id: 'm-34', name: 'Paneer Butter Masala', category: 'Main Course', price: 285, available: true },
  { id: 'm-35', name: 'Chicken Curry (4pcs)', category: 'Main Course', price: 389, available: true },
  { id: 'm-36', name: 'Mutton Curry (4pcs)', category: 'Main Course', price: 489, available: true },
  { id: 'm-37', name: 'Paneer Bhurji', category: 'Main Course', price: 298, available: true },
  { id: 'm-38', name: 'Jeera Aloo', category: 'Main Course', price: 249, available: true },
  { id: 'm-39', name: 'Gatta Masala', category: 'Main Course', price: 198, available: true },
  { id: 'm-40', name: 'Daal Tadka', category: 'Main Course', price: 198, available: true },
  { id: 'm-41', name: 'Daal Fry', category: 'Main Course', price: 149, available: true },
  { id: 'm-42', name: 'Kadhi Pakoda', category: 'Main Course', price: 198, available: true },
  { id: 'm-43', name: 'Sev Tamatar', category: 'Main Course', price: 249, available: true },
  { id: 'm-44', name: 'Dinner Buffet (Per Person)', category: 'Main Course', price: 600, available: true },

  // Rice & Roti
  { id: 'm-45', name: 'Plain Rice', category: 'Rice & Roti', price: 198, available: true },
  { id: 'm-46', name: 'Jeera Rice', category: 'Rice & Roti', price: 248, available: true },
  { id: 'm-47', name: 'Veg Pulao', category: 'Rice & Roti', price: 298, available: true },
  { id: 'm-48', name: 'Plain Chapati', category: 'Rice & Roti', price: 29, available: true },
  { id: 'm-49', name: 'Chapati With Butter', category: 'Rice & Roti', price: 38, available: true },
  { id: 'm-50', name: 'Paratha Plain', category: 'Rice & Roti', price: 59, available: true },
  { id: 'm-51', name: 'Aloo Paratha', category: 'Rice & Roti', price: 149, available: true },
  { id: 'm-52', name: 'Pyaz Paratha', category: 'Rice & Roti', price: 149, available: true },

  // Breakfast
  { id: 'm-53', name: 'Bread Toast Butter (2)', category: 'Breakfast', price: 50, available: true },
  { id: 'm-54', name: 'Bread Toast Jam (2)', category: 'Breakfast', price: 60, available: true },
  { id: 'm-55', name: 'Boiled Eggs', category: 'Breakfast', price: 149, available: true },
  { id: 'm-56', name: 'Egg Bhurji', category: 'Breakfast', price: 149, available: true },
  { id: 'm-57', name: 'Poha', category: 'Breakfast', price: 98, available: true },
  { id: 'm-58', name: 'Bread Pakoda', category: 'Breakfast', price: 98, available: true },
  { id: 'm-59', name: 'French Toast', category: 'Breakfast', price: 149, available: true },
  { id: 'm-60', name: 'Omelette', category: 'Breakfast', price: 98, available: true },
  { id: 'm-61', name: 'Breakfast Buffet (Per Person)', category: 'Breakfast', price: 300, available: true },

  // Raita & Salad
  { id: 'm-62', name: 'Boondi Raita', category: 'Raita & Salad', price: 95, available: true },
  { id: 'm-63', name: 'Veg Raita', category: 'Raita & Salad', price: 149, available: true },
  { id: 'm-64', name: 'Plain Curd', category: 'Raita & Salad', price: 58, available: true },
  { id: 'm-65', name: 'Chaach', category: 'Raita & Salad', price: 68, available: true },
  { id: 'm-66', name: 'Green Salad', category: 'Raita & Salad', price: 119, available: true },

  // Beverages
  { id: 'm-67', name: 'Regular Tea', category: 'Beverages', price: 48, available: true },
  { id: 'm-68', name: 'Masala Tea', category: 'Beverages', price: 58, available: true },
  { id: 'm-69', name: 'Coffee', category: 'Beverages', price: 80, available: true },
  { id: 'm-70', name: 'Cold Coffee', category: 'Beverages', price: 148, available: true },
  { id: 'm-71', name: 'Nimbu Pani', category: 'Beverages', price: 49, available: true },
  { id: 'm-72', name: 'Nimbu Soda', category: 'Beverages', price: 59, available: true },
  { id: 'm-73', name: 'Hot Chocolate', category: 'Beverages', price: 249, available: true },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'KOT-40',
    guestId: 'g-10',
    guestName: 'Resident Group 10',
    roomNumber: 'Villa 101',
    orderTime: 'Just now',
    status: 'Pending',
    items: [
      { menuItemId: 'm-10', name: 'French Fries Regular', quantity: 1, unitPrice: 149 },
      { menuItemId: 'm-16', name: 'Fried Papad', quantity: 1, unitPrice: 40 }
    ],
    totalAmount: 189
  },
  {
    id: 'KOT-39',
    guestId: 'g-10',
    guestName: 'Resident Group 10',
    roomNumber: 'Villa 101',
    orderTime: '15 mins ago',
    status: 'Pending',
    items: [
      { menuItemId: 'm-12', name: 'Chicken Tikka', quantity: 1, unitPrice: 359 },
      { menuItemId: 'm-13', name: 'Chicken Seekh Kebab', quantity: 1, unitPrice: 289 }
    ],
    totalAmount: 648
  },
  {
    id: 'KOT-33',
    guestId: 'g-10',
    guestName: 'Resident Group 10',
    roomNumber: 'Villa 101',
    orderTime: '1 hour ago',
    status: 'Preparing',
    items: [
      { menuItemId: 'm-2', name: 'Paneer Pakoda (10pcs)', quantity: 1, unitPrice: 195 },
      { menuItemId: 'm-5', name: 'Mix-Veg Pakoda (12pcs)', quantity: 1, unitPrice: 198 },
      { menuItemId: 'm-14', name: 'Mutton Seekh Kebab', quantity: 1, unitPrice: 389 }
    ],
    totalAmount: 782
  },
  {
    id: 'KOT-30',
    guestId: 'g-10',
    guestName: 'Resident Group 10',
    roomNumber: 'Villa 101',
    orderTime: 'Yesterday',
    status: 'Fulfilled',
    items: [
      { menuItemId: 'm-10', name: 'French Fries Regular', quantity: 1, unitPrice: 149 },
      { menuItemId: 'm-11', name: 'French Fries Peri-Peri', quantity: 1, unitPrice: 179 }
    ],
    totalAmount: 328
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'inv-1', name: 'Atta (Wheat Flour)', category: 'Flours & Grains', currentStock: 40, minThreshold: 10, unit: 'Kg' },
  { id: 'inv-2', name: 'Milk', category: 'Dairy', currentStock: 2.5, minThreshold: 5, unit: 'Liter' },
  { id: 'inv-3', name: 'Mustard Oil', category: 'Oils & Dairy Staples', currentStock: 4, minThreshold: 5, unit: 'Liter' },
  { id: 'inv-4', name: 'Basmati Rice', category: 'Flours & Grains', currentStock: 25, minThreshold: 10, unit: 'Kg' },
  { id: 'inv-5', name: 'Paneer', category: 'Dairy', currentStock: 3, minThreshold: 5, unit: 'Kg' },
  { id: 'inv-6', name: 'Amul Butter', category: 'Dairy', currentStock: 600, minThreshold: 1000, unit: 'Gms' },
  { id: 'inv-7', name: 'Ajino Moto', category: 'Spices & Seasonings', currentStock: 20, minThreshold: 50, unit: 'Gm' },
  { id: 'inv-8', name: 'Chicken', category: 'Non Veg', currentStock: 8, minThreshold: 3, unit: 'Kg' },
  { id: 'inv-9', name: 'Mutton', category: 'Non Veg', currentStock: 4, minThreshold: 2, unit: 'Kg' },
  { id: 'inv-10', name: 'LPG Gas Cylinder', category: 'Kitchen Appliance Repairs', currentStock: 2, minThreshold: 3, unit: 'Pcs' },
  { id: 'inv-11', name: 'French Fries', category: 'Frozen / Cold', currentStock: 5, minThreshold: 2, unit: 'Kg' },
  { id: 'inv-12', name: 'Bread', category: 'Bakery', currentStock: 4, minThreshold: 2, unit: 'Pkt' }
];

export const INITIAL_REQUISITIONS: Requisition[] = [
  {
    id: 'REQ-1166',
    itemName: 'Green Pea & Hari Mirchi',
    requestedQty: 2,
    unit: 'Kg',
    requestedAt: '2026-07-21 10:21 PM',
    status: 'Pending',
    requestedBy: 'Tarpan'
  },
  {
    id: 'REQ-1165',
    itemName: 'Black Pepper & Basmati Rice',
    requestedQty: 2,
    unit: 'Pc',
    requestedAt: '2026-07-21 09:05 PM',
    status: 'Pending',
    requestedBy: 'Tarpan'
  },
  {
    id: 'REQ-1164',
    itemName: 'Ajino Moto & Amla',
    requestedQty: 2,
    unit: 'Packets',
    requestedAt: '2026-07-21 08:53 PM',
    status: 'Pending',
    requestedBy: 'Tarpan'
  }
];

export const INITIAL_PETTY_CASH: PettyCashEntry[] = [
  {
    id: 'pc-1',
    date: '2026-07-21',
    category: 'Kitchen Grocery',
    description: 'Chess board for recreational lounge',
    vendor: 'Tarpan',
    amount: 120,
    type: 'Expense'
  },
  {
    id: 'pc-2',
    date: '2026-07-21',
    category: 'Farm Supplies',
    description: 'Bat & Ball sports equipment',
    vendor: 'Kamlesh',
    amount: 150,
    type: 'Expense'
  },
  {
    id: 'pc-3',
    date: '2026-07-21',
    category: 'Utilities',
    description: 'Cash Float Top-up from Main Bank Account',
    vendor: 'On-Site Cash Safe',
    amount: 5000,
    type: 'Replenishment'
  }
];

export const INITIAL_STAFF: StaffMember[] = [
  { id: 'st-1', name: 'Abhijiet', role: 'Kitchen Assistant', phone: '+91 98281 12121', monthlySalary: 22000, status: 'Active' },
  { id: 'st-2', name: 'Ashish Mandal', role: 'Chef', phone: '+91 98281 14141', monthlySalary: 32000, status: 'Active' },
  { id: 'st-3', name: 'Kamlesh', role: 'Farm Supervisor', phone: '+91 98281 12020', monthlySalary: 25000, status: 'Active' },
  { id: 'st-4', name: 'Kinkar Sarkar', role: 'Housekeeping', phone: '+91 98281 19191', monthlySalary: 18000, status: 'Active' },
  { id: 'st-5', name: 'Pranay', role: 'Housekeeping', phone: '+91 98281 20202', monthlySalary: 18000, status: 'Active' },
  { id: 'st-6', name: 'Ramesh', role: 'Housekeeping', phone: '+91 98281 21212', monthlySalary: 18000, status: 'Active' },
  { id: 'st-7', name: 'Rana Das', role: 'Kitchen Assistant', phone: '+91 98281 22222', monthlySalary: 20000, status: 'Active' },
  { id: 'st-8', name: 'Rohit', role: 'Manager', phone: '+91 98281 11111', monthlySalary: 35000, status: 'Active' },
  { id: 'st-9', name: 'Samar Sil', role: 'Housekeeping', phone: '+91 98281 23232', monthlySalary: 18000, status: 'Active' },
  { id: 'st-10', name: 'Subrata', role: 'Chef', phone: '+91 98281 13131', monthlySalary: 30000, status: 'Active' },
  { id: 'st-11', name: 'Tarpan', role: 'Manager', phone: '+91 98281 36850', monthlySalary: 50000, status: 'Active' }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  // Ashish Mandal
  { id: 'att-1', date: '2026-07-10', staffId: 'st-2', staffName: 'Ashish Mandal', status: 'Present' },
  { id: 'att-2', date: '2026-07-11', staffId: 'st-2', staffName: 'Ashish Mandal', status: 'Present' },
  { id: 'att-3', date: '2026-07-12', staffId: 'st-2', staffName: 'Ashish Mandal', status: 'Present' },
  // Kamlesh
  { id: 'att-4', date: '2026-07-10', staffId: 'st-3', staffName: 'Kamlesh', status: 'Present' },
  { id: 'att-5', date: '2026-07-11', staffId: 'st-3', staffName: 'Kamlesh', status: 'Present' },
  // Kinkar Sarkar
  { id: 'att-6', date: '2026-07-11', staffId: 'st-4', staffName: 'Kinkar Sarkar', status: 'Present' },
  // Pranay
  { id: 'att-7', date: '2026-07-11', staffId: 'st-5', staffName: 'Pranay', status: 'Present' },
  // Ramesh
  { id: 'att-8', date: '2026-07-11', staffId: 'st-6', staffName: 'Ramesh', status: 'Present' },
  // Rana Das
  { id: 'att-9', date: '2026-07-11', staffId: 'st-7', staffName: 'Rana Das', status: 'Present' },
  // Rohit
  { id: 'att-10', date: '2026-07-04', staffId: 'st-8', staffName: 'Rohit', status: 'Half Day' },
  { id: 'att-11', date: '2026-07-16', staffId: 'st-8', staffName: 'Rohit', status: 'Half Day' },
  // Subrata
  { id: 'att-12', date: '2026-07-17', staffId: 'st-10', staffName: 'Subrata', status: 'Absent' },
  { id: 'att-13', date: '2026-07-18', staffId: 'st-10', staffName: 'Subrata', status: 'Absent' },
  { id: 'att-14', date: '2026-07-19', staffId: 'st-10', staffName: 'Subrata', status: 'Absent' },
  { id: 'att-15', date: '2026-07-20', staffId: 'st-10', staffName: 'Subrata', status: 'Absent' },
  // Tarpan
  { id: 'att-16', date: '2026-07-10', staffId: 'st-11', staffName: 'Tarpan', status: 'Half Day' },
  { id: 'att-17', date: '2026-07-11', staffId: 'st-11', staffName: 'Tarpan', status: 'Half Day' }
];

export const INITIAL_USER_ACCOUNTS: UserAccount[] = [
  { id: 'usr-1', username: 'Abhijiet', role: 'Staff Kitchen', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-2', username: 'Ashish Mandal', role: 'Staff', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-3', username: 'Kamlesh', role: 'Staff', passcodePin: '1234', isFinancialHandler: true, status: 'Active' },
  { id: 'usr-4', username: 'Kinkar Sarkar', role: 'Staff', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-5', username: 'Pranay', role: 'Staff', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-6', username: 'Ramesh', role: 'Staff', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-7', username: 'Rana Das', role: 'Staff', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-8', username: 'Rohit', role: 'Admin', passcodePin: '1234', isFinancialHandler: true, status: 'Active' },
  { id: 'usr-9', username: 'Samar Sil', role: 'Staff', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-10', username: 'Subrata', role: 'Admin', passcodePin: '1234', isFinancialHandler: false, status: 'Active' },
  { id: 'usr-11', username: 'Tarpan', role: 'Super Admin', passcodePin: '9828', isFinancialHandler: true, qrCodeUrl: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=300&q=80', status: 'Active' }
];

export const INITIAL_PAYEES: PayeeEntity[] = [
  { id: 'pay-1', name: 'Disposable Shop', type: 'Vendor' },
  { id: 'pay-2', name: 'Nandkishore', type: 'Third Party', qrCodeUrl: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=300&q=80' },
  { id: 'pay-3', name: 'Raju', type: 'Vendor' }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'aud-300', timestamp: '2026-07-24 00:32:51', user: 'Tarpan', action: 'Registered new KOT Food Ticket (#40) for Guest [Walk-In Guest]. Items Ordered: 1x French Fries Regular, 1x Fried Papad.' },
  { id: 'aud-299', timestamp: '2026-07-24 00:22:27', user: 'Tarpan', action: 'Registered new KOT Food Ticket (#39) for Guest [Walk-In Guest]. Items Ordered: 1x Chicken Tikka, 1x Chicken Seekh Kebab.' },
  { id: 'aud-298', timestamp: '2026-07-22 01:24:56', user: 'Tarpan', action: 'Registered new KOT Food Ticket (#37) for Guest [Walk-In Guest]. Items Ordered: 1x French Fries Peri-Peri.' },
  { id: 'aud-297', timestamp: '2026-07-22 01:23:36', user: 'Tarpan', action: 'Registered new KOT Food Ticket (#36) for Guest [Walk-In Guest]. Items Ordered: 1x Aloo Pakoda (10pcs).' },
  { id: 'aud-276', timestamp: '2026-07-21 22:52:35', user: 'Tarpan', action: 'Deleted kitchen purchase record ID #41: Removed 20 Gm of \'Ajino Moto\' (Total Value: ₹300.00).' },
  { id: 'aud-275', timestamp: '2026-07-21 22:52:15', user: 'Tarpan', action: 'Registered a kitchen purchase: 20 Gm of \'Ajino Moto\' (Total Value: ₹300.00).' }
];
