import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export type TransactionType = 'sent' | 'received' | 'recharge' | 'bill' | 'cashback' | 'failed';
export type TransactionStatus = 'success' | 'pending' | 'failed';

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: TransactionType;
  status: TransactionStatus;
  dateTime: Date;
  receiverUpiId: string;
  upiTransactionId?: string;
  note?: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  upiId: string;
  isRecent: boolean;
  isFavorite: boolean;
  avatarColor?: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  accountType: string;
  isDefault: boolean;
  bankLogoColor: string;
}

interface User {
  name: string;
  phone: string;
  upiId: string;
  balance: number;
  email?: string;
  bankAccounts: BankAccount[];
}

interface AuthState {
  isLoggedIn: boolean;
  hasMpin: boolean;
  mpinVerified: boolean;
  user: User | null;
}

interface AppState {
  auth: AuthState;
  transactions: Transaction[];
  contacts: Contact[];
  darkMode: boolean;
}

type Action =
  | { type: 'LOGIN'; payload: { phone: string } }
  | { type: 'LOGOUT' }
  | { type: 'SET_MPIN' }
  | { type: 'VERIFY_MPIN' }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_BALANCE'; payload: number }
  | { type: 'ADD_CONTACT'; payload: Contact }
  | { type: 'TOGGLE_DARK' };

const generateId = () => Math.random().toString(36).substring(2, 9);
export { generateId };

export const INITIAL_CONTACTS: Contact[] = [
  { id: 'c1', name: 'Rahul Sharma', phone: '9876543210', upiId: 'rahul@okicici', isRecent: true, isFavorite: true, avatarColor: '#1A73E8' },
  { id: 'c2', name: 'Priya Patel', phone: '9876543211', upiId: 'priya@okhdfc', isRecent: true, isFavorite: false, avatarColor: '#E91E63' },
  { id: 'c3', name: 'Amit Kumar', phone: '9876543212', upiId: 'amit@oksbi', isRecent: true, isFavorite: true, avatarColor: '#34A853' },
  { id: 'c4', name: 'Neha Singh', phone: '9876543213', upiId: 'neha@okaxis', isRecent: true, isFavorite: false, avatarColor: '#9C27B0' },
  { id: 'c5', name: 'Vikram Reddy', phone: '9876543214', upiId: 'vikram@okicici', isRecent: true, isFavorite: false, avatarColor: '#5C6BC0' },
  { id: 'c6', name: 'Sneha Gupta', phone: '9876543215', upiId: 'sneha@okhdfc', isRecent: true, isFavorite: true, avatarColor: '#F57C00' },
  { id: 'c7', name: 'Aditya Verma', phone: '9876543216', upiId: 'aditya@oksbi', isRecent: false, isFavorite: false, avatarColor: '#00ACC1' },
  { id: 'c8', name: 'Pooja Desai', phone: '9876543217', upiId: 'pooja@okaxis', isRecent: false, isFavorite: false, avatarColor: '#00897B' },
  { id: 'c9', name: 'Suresh Yadav', phone: '9876543218', upiId: 'suresh@oksbi', isRecent: false, isFavorite: false, avatarColor: '#795548' },
  { id: 'c10', name: 'Kavita Nair', phone: '9876543219', upiId: 'kavita@okhdfc', isRecent: false, isFavorite: false, avatarColor: '#EA4335' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't1', title: 'Rahul Sharma', subtitle: 'Paid for dinner', amount: 850, type: 'sent', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 2), receiverUpiId: 'rahul@okicici', upiTransactionId: '123456789012' },
  { id: 't2', title: 'Jio Prepaid', subtitle: 'Mobile Recharge', amount: 299, type: 'recharge', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 24), receiverUpiId: 'jio@okbiz', upiTransactionId: '123456789013' },
  { id: 't3', title: 'Priya Patel', subtitle: 'Rent split', amount: 4500, type: 'received', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 48), receiverUpiId: 'priya@okhdfc', upiTransactionId: '123456789014' },
  { id: 't4', title: 'Zomato', subtitle: 'Food delivery', amount: 345, type: 'sent', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 72), receiverUpiId: 'zomato@okbiz', upiTransactionId: '123456789015' },
  { id: 't5', title: 'GPay Cashback', subtitle: 'GPay Reward', amount: 25, type: 'cashback', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 73), receiverUpiId: 'gpay@okbiz' },
  { id: 't6', title: 'BESCOM', subtitle: 'Electricity Bill', amount: 1240, type: 'bill', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 96), receiverUpiId: 'bescom@okbiz', upiTransactionId: '123456789016' },
  { id: 't7', title: 'Amit Kumar', subtitle: 'Movie tickets', amount: 600, type: 'sent', status: 'failed', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 120), receiverUpiId: 'amit@oksbi', upiTransactionId: '123456789017' },
  { id: 't8', title: 'Salary Credit', subtitle: 'Acme Corp', amount: 45000, type: 'received', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 240), receiverUpiId: 'acme@okbiz', upiTransactionId: '123456789018' },
  { id: 't9', title: 'Netflix', subtitle: 'Monthly subscription', amount: 649, type: 'bill', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 300), receiverUpiId: 'netflix@okbiz', upiTransactionId: '123456789019' },
  { id: 't10', title: 'Neha Singh', subtitle: 'Grocery split', amount: 320, type: 'received', status: 'success', dateTime: new Date(Date.now() - 1000 * 60 * 60 * 360), receiverUpiId: 'neha@okaxis', upiTransactionId: '123456789020' },
];

const INITIAL_STATE: AppState = {
  auth: {
    isLoggedIn: false,
    hasMpin: false,
    mpinVerified: false,
    user: null,
  },
  transactions: INITIAL_TRANSACTIONS,
  contacts: INITIAL_CONTACTS,
  darkMode: false,
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        auth: {
          isLoggedIn: true,
          hasMpin: false,
          mpinVerified: false,
          user: {
            name: 'Demo User',
            phone: action.payload.phone,
            upiId: 'demo@okicici',
            email: 'demo@example.com',
            balance: 12580.50,
            bankAccounts: [
              {
                id: 'b1',
                bankName: 'HDFC Bank',
                accountNumber: '50100123456789',
                ifscCode: 'HDFC0001234',
                accountType: 'Savings',
                isDefault: true,
                bankLogoColor: '#004C8F',
              },
              {
                id: 'b2',
                bankName: 'SBI',
                accountNumber: '31234567890',
                ifscCode: 'SBIN0001234',
                accountType: 'Savings',
                isDefault: false,
                bankLogoColor: '#2196F3',
              },
            ],
          },
        },
      };
    case 'LOGOUT':
      return {
        ...state,
        auth: { isLoggedIn: false, hasMpin: false, mpinVerified: false, user: null },
      };
    case 'SET_MPIN':
      return {
        ...state,
        auth: { ...state.auth, hasMpin: true, mpinVerified: true },
      };
    case 'VERIFY_MPIN':
      return {
        ...state,
        auth: { ...state.auth, mpinVerified: true },
      };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case 'UPDATE_BALANCE':
      if (state.auth.user) {
        return {
          ...state,
          auth: {
            ...state.auth,
            user: { ...state.auth.user, balance: state.auth.user.balance + action.payload },
          },
        };
      }
      return state;
    case 'ADD_CONTACT':
      return { ...state, contacts: [...state.contacts, action.payload] };
    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, INITIAL_STATE);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useApp must be used within AppProvider');
  return context;
}
