import { Switch, Route, Redirect } from 'wouter';
import { AppProvider, useApp } from './store';
import { PhoneShell } from './components/PhoneShell';

import { Splash } from './pages/Splash';
import { Onboarding } from './pages/Onboarding';
import { Login } from './pages/Login';
import { Otp } from './pages/Otp';
import { SetMpin } from './pages/SetMpin';
import { Mpin } from './pages/Mpin';
import { Home } from './pages/Home';
import { SendMoney } from './pages/SendMoney';
import { Payment } from './pages/Payment';
import { PaymentSuccess } from './pages/PaymentSuccess';
import { History } from './pages/History';
import { TransactionDetail } from './pages/TransactionDetail';
import { Analytics } from './pages/Analytics';
import { Profile } from './pages/Profile';
import { Notifications } from './pages/Notifications';
import { ScanPay } from './pages/ScanPay';
import { GenerateQR } from './pages/GenerateQR';
import { Bills } from './pages/Bills';
import { Recharge } from './pages/Recharge';
import { Offers } from './pages/Offers';
import { MoreServices } from './pages/MoreServices';
import { BankTransfer } from './pages/BankTransfer';
import { RequestMoney } from './pages/RequestMoney';
import { PaymentReminders } from './pages/PaymentReminders';
import { HelpSupport } from './pages/HelpSupport';
import { BankAccounts } from './pages/BankAccounts';
import { PersonalInfo } from './pages/PersonalInfo';
import { PrivacySecurity } from './pages/PrivacySecurity';
import { NotFound } from './pages/not-found';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  if (!state.auth.isLoggedIn) return <Redirect to="/login" />;
  if (!state.auth.hasMpin) return <Redirect to="/set-mpin" />;
  if (!state.auth.mpinVerified) return <Redirect to="/mpin" />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <PhoneShell>
      <Switch>
        {/* Auth flow */}
        <Route path="/" component={Splash} />
        <Route path="/onboarding" component={Onboarding} />
        <Route path="/login" component={Login} />
        <Route path="/otp" component={Otp} />
        <Route path="/set-mpin" component={SetMpin} />
        <Route path="/mpin" component={Mpin} />

        {/* Main app — protected */}
        <Route path="/home">
          <AuthGuard><Home /></AuthGuard>
        </Route>
        <Route path="/send">
          <AuthGuard><SendMoney /></AuthGuard>
        </Route>
        <Route path="/pay/:contactId">
          <AuthGuard><Payment /></AuthGuard>
        </Route>
        <Route path="/pay-success/:id">
          <AuthGuard><PaymentSuccess /></AuthGuard>
        </Route>
        <Route path="/history">
          <AuthGuard><History /></AuthGuard>
        </Route>
        <Route path="/transaction/:id">
          <AuthGuard><TransactionDetail /></AuthGuard>
        </Route>
        <Route path="/analytics">
          <AuthGuard><Analytics /></AuthGuard>
        </Route>
        <Route path="/profile">
          <AuthGuard><Profile /></AuthGuard>
        </Route>
        <Route path="/notifications">
          <AuthGuard><Notifications /></AuthGuard>
        </Route>
        <Route path="/scan-pay">
          <AuthGuard><ScanPay /></AuthGuard>
        </Route>
        <Route path="/generate-qr">
          <AuthGuard><GenerateQR /></AuthGuard>
        </Route>
        <Route path="/bills">
          <AuthGuard><Bills /></AuthGuard>
        </Route>
        <Route path="/recharge">
          <AuthGuard><Recharge /></AuthGuard>
        </Route>
        <Route path="/offers">
          <AuthGuard><Offers /></AuthGuard>
        </Route>
        <Route path="/more-services">
          <AuthGuard><MoreServices /></AuthGuard>
        </Route>
        <Route path="/bank-transfer">
          <AuthGuard><BankTransfer /></AuthGuard>
        </Route>
        <Route path="/request-money">
          <AuthGuard><RequestMoney /></AuthGuard>
        </Route>
        <Route path="/reminders">
          <AuthGuard><PaymentReminders /></AuthGuard>
        </Route>
        <Route path="/help-support">
          <AuthGuard><HelpSupport /></AuthGuard>
        </Route>
        <Route path="/bank-accounts">
          <AuthGuard><BankAccounts /></AuthGuard>
        </Route>
        <Route path="/personal-info">
          <AuthGuard><PersonalInfo /></AuthGuard>
        </Route>
        <Route path="/privacy-security">
          <AuthGuard><PrivacySecurity /></AuthGuard>
        </Route>

        <Route component={NotFound} />
      </Switch>
    </PhoneShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
