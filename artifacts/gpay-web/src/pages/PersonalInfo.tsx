import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Edit2, Check, X } from 'lucide-react';
import { useApp } from '../store';

export function PersonalInfo() {
  const [, setLocation] = useLocation();
  const { state } = useApp();
  const user = state.auth.user;
  const [editingField, setEditingField] = useState<string | null>(null);
  const [values, setValues] = useState({
    name: user?.name ?? '',
    email: user?.email ?? 'demo@example.com',
    dob: '15 Jan 1995',
    gender: 'Male',
    address: '123, MG Road, Bangalore - 560001',
    panCard: 'ABCDE1234F',
  });
  const [tempValue, setTempValue] = useState('');

  const fields = [
    { key: 'name', label: 'Full Name', icon: '👤', editable: true },
    { key: 'phone', label: 'Phone Number', value: `+91 ${user?.phone ?? ''}`, icon: '📱', editable: false },
    { key: 'upiId', label: 'UPI ID', value: user?.upiId ?? '', icon: '@', editable: false },
    { key: 'email', label: 'Email Address', icon: '✉️', editable: true },
    { key: 'dob', label: 'Date of Birth', icon: '🎂', editable: true },
    { key: 'gender', label: 'Gender', icon: '⚧', editable: false },
    { key: 'address', label: 'Address', icon: '🏠', editable: true },
    { key: 'panCard', label: 'PAN Card', icon: '🪪', editable: false },
  ];

  const startEdit = (key: string) => {
    setTempValue(values[key as keyof typeof values] ?? '');
    setEditingField(key);
  };
  const saveEdit = () => {
    if (editingField && tempValue.trim()) {
      setValues(v => ({ ...v, [editingField]: tempValue }));
    }
    setEditingField(null);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/profile')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Personal Information</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-4">
        {/* Avatar */}
        <div className="flex flex-col items-center py-4">
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl font-black text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
            {values.name[0]}
          </div>
          <button className="mt-3 text-[#1565C0] text-sm font-semibold flex items-center gap-1">
            <Edit2 size={14} /> Change Photo
          </button>
        </div>

        {/* Fields */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
          {fields.map(field => {
            const displayValue = field.value ?? values[field.key as keyof typeof values] ?? '';
            const isEditing = editingField === field.key;
            return (
              <div key={field.key} className="px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-base shrink-0">
                    {field.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 mb-0.5">{field.label}</p>
                    {isEditing ? (
                      <input autoFocus value={tempValue} onChange={e => setTempValue(e.target.value)}
                        className="w-full text-sm font-semibold text-gray-900 outline-none border-b-2 border-[#1565C0] pb-0.5 bg-transparent" />
                    ) : (
                      <p className="text-sm font-semibold text-gray-900 truncate">{displayValue}</p>
                    )}
                  </div>
                  {field.editable && !isEditing && (
                    <button onClick={() => startEdit(field.key)} className="text-gray-400 hover:text-[#1565C0] shrink-0 transition-colors">
                      <Edit2 size={16} />
                    </button>
                  )}
                  {isEditing && (
                    <div className="flex gap-1 shrink-0">
                      <button onClick={saveEdit} className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center">
                        <Check size={14} className="text-green-600" />
                      </button>
                      <button onClick={() => setEditingField(null)} className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center">
                        <X size={14} className="text-red-400" />
                      </button>
                    </div>
                  )}
                  {!field.editable && (
                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                      <span className="text-[10px] text-gray-400">🔒</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <p className="text-xs text-amber-700 font-medium">⚠️ Some details like Phone Number and PAN cannot be changed here. Contact support if you need to update them.</p>
        </div>
      </div>
    </div>
  );
}
