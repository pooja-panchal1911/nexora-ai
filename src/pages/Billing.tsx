import React, { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Download,
  Plus,
  ShieldCheck,
  Zap,
  ArrowRight,
  TrendingUp,
  Clock,
  DollarSign,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge, Modal } from '../components/common/UIComponents';
import { PRICING_PLANS } from '../data/mockData';

export const Billing: React.FC = () => {
  const { user, updateUser, addToast } = useApp();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [cardHolder, setCardHolder] = useState('Pooja Sharma');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('888');

  const [invoices, setInvoices] = useState([
    { id: 'INV-2026-003', date: 'Feb 01, 2026', amount: '$184.20', status: 'Paid', plan: 'Enterprise Pro' },
    { id: 'INV-2026-002', date: 'Jan 01, 2026', amount: '$184.20', status: 'Paid', plan: 'Enterprise Pro' },
    { id: 'INV-2026-001', date: 'Dec 01, 2025', amount: '$184.20', status: 'Paid', plan: 'Enterprise Pro' },
  ]);

  const handleSelectPlan = (planName: string) => {
    updateUser({ plan: planName as any });
    addToast('Plan Updated', `Your workspace is now subscribed to ${planName}`, 'success');
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddCardModalOpen(false);
    addToast('Payment Method Added', 'Primary credit card updated', 'success');
  };

  const handleDownloadInvoice = (invId: string) => {
    addToast('Invoice Downloaded', `PDF invoice ${invId} downloaded`, 'success');
  };

  const usagePercent = Math.min(100, Math.round((user.tokensUsed / user.tokenLimit) * 100));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Billing & Subscription
            </h1>
            <Badge variant="emerald" size="sm">
              Active Tier
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your subscription tiers, token limits, payment methods, and enterprise tax invoices.
          </p>
        </div>
      </div>

      {/* Current Plan Overview Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Current Plan</span>
              <Badge variant="primary" size="sm">
                {user.plan}
              </Badge>
            </div>
            <h2 className="text-2xl font-extrabold font-display text-slate-900 dark:text-white mt-1">
              $199 / month <span className="text-xs font-normal text-slate-400">(Renews March 01, 2026)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Includes 3,000,000 monthly tokens, unlimited seats, and custom model fine-tuning.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-right min-w-[200px]">
            <span className="text-slate-400 text-xs block">Monthly Token Quota</span>
            <span className="text-lg font-bold font-mono text-slate-900 dark:text-white">
              {(user.tokensUsed / 1000000).toFixed(2)}M / {(user.tokenLimit / 1000000).toFixed(1)}M
            </span>
            <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: `${usagePercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Comparison Grid */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
              Available Subscription Tiers
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Scale compute resources seamlessly as your traffic scales.
            </p>
          </div>

          {/* Annual / Monthly Toggle */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700/80 self-start sm:self-center">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <span>Annual</span>
              <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan) => {
            const isCurrent = user.plan === plan.name;
            const price =
              billingCycle === 'annual'
                ? Math.round(plan.price * 0.8)
                : plan.price;

            return (
              <div
                key={plan.id}
                className={`p-6 rounded-3xl bg-white dark:bg-[#0E1524] border transition-all flex flex-col justify-between relative ${
                  plan.popular
                    ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-lg'
                    : 'border-slate-200/90 dark:border-slate-800/80 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    {isCurrent && (
                      <Badge variant="primary" size="sm">
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 min-h-[32px]">
                    {plan.description}
                  </p>

                  <div className="mt-4 mb-6">
                    <span className="text-3xl font-extrabold font-display text-slate-900 dark:text-white">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-400 ml-1">/ month</span>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Included Capabilities
                    </span>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Button
                    variant={isCurrent ? 'outline' : plan.popular ? 'primary' : 'secondary'}
                    size="md"
                    disabled={isCurrent}
                    onClick={() => handleSelectPlan(plan.name)}
                    className="w-full justify-center"
                  >
                    {isCurrent ? 'Current Plan' : `Switch to ${plan.name}`}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Methods & Invoice History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Payment Methods (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Payment Methods
            </h3>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => setIsAddCardModalOpen(true)}
            >
              Add Card
            </Button>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono tracking-widest text-slate-400">CORPORATE VISA</span>
              <CreditCard className="w-5 h-5 text-slate-300" />
            </div>
            <div className="text-lg font-mono tracking-wider pt-2">
              •••• •••• •••• 4242
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <div>
                <span className="text-[10px] uppercase block">Cardholder</span>
                <span className="text-white font-semibold">{cardHolder}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase block">Expires</span>
                <span className="text-white font-semibold">{cardExpiry}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice History (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
          <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
            Billing History & Receipts
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                  <th className="pb-3 font-semibold">Invoice</th>
                  <th className="pb-3 font-semibold">Billing Period</th>
                  <th className="pb-3 font-semibold">Amount</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold text-right">PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-850">
                    <td className="py-3 font-mono font-bold text-slate-900 dark:text-white">
                      {inv.id}
                    </td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">
                      {inv.date}
                    </td>
                    <td className="py-3 font-mono font-semibold text-slate-800 dark:text-slate-200">
                      {inv.amount}
                    </td>
                    <td className="py-3">
                      <Badge variant="emerald" size="sm">
                        {inv.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleDownloadInvoice(inv.id)}
                        className="p-1 text-slate-400 hover:text-blue-500"
                        title="Download PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Card Modal */}
      <Modal
        isOpen={isAddCardModalOpen}
        onClose={() => setIsAddCardModalOpen(false)}
        title="Add Credit / Debit Card"
      >
        <form onSubmit={handleAddCard} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Cardholder Name
            </label>
            <input
              type="text"
              required
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Card Number
            </label>
            <input
              type="text"
              required
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="4242 •••• •••• ••••"
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-sm text-slate-900 dark:text-white font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Expiry Date
              </label>
              <input
                type="text"
                required
                value={cardExpiry}
                onChange={(e) => setCardExpiry(e.target.value)}
                placeholder="MM/YY"
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-sm text-slate-900 dark:text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                CVC / CVV
              </label>
              <input
                type="text"
                required
                value={cardCvc}
                onChange={(e) => setCardCvc(e.target.value)}
                placeholder="123"
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-sm text-slate-900 dark:text-white font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="outline" size="md" onClick={() => setIsAddCardModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Save Card
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
