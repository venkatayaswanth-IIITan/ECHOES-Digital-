import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { Users, UserPlus, Shield, Share2, Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const FamilySharingSection: React.FC = () => {
  const navigate = useNavigate();
  const { familyMembers, inviteFamilyMember, addToast } = useApp();
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Editor' | 'Viewer'>('Viewer');

  const handleQuickInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    inviteFamilyMember({
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      relationship: 'Family Member',
      role: inviteRole,
    });
    setInviteEmail('');
  };

  return (
    <section className="py-28 bg-background dark:bg-stone-950 relative border-t border-stone-200/80 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-700 dark:text-gold-400">
            Collaborative Vault
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-50 mt-3 mb-5">
            Preserve memories together.
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed">
            Invite siblings, parents, and children to contribute forgotten photos, stories, and voice memories into a single sacred family archive.
          </p>
        </div>

        {/* Family Grid & Quick Invite Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Family Member Cards */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                Family Circle ({familyMembers.length} Members)
              </span>
              <button
                onClick={() => navigate('/family')}
                className="text-xs font-semibold text-gold-700 dark:text-gold-400 hover:underline flex items-center gap-1"
              >
                Manage Permissions <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {familyMembers.slice(0, 4).map((member) => (
                <div
                  key={member.id}
                  className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft flex items-center gap-4 hover:shadow-medium transition-all"
                >
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-12 h-12 rounded-full object-cover border border-gold-300/40 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {member.name}
                    </h4>
                    <p className="text-xs text-stone-500 truncate">{member.relationship}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          member.role === 'Owner'
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                            : member.role === 'Editor'
                            ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
                        }`}
                      >
                        {member.role}
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono">
                        {member.status === 'active' ? 'Active' : 'Pending'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Quick Family Invite Form & Permission Controls */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-sand-50/80 dark:bg-stone-900 border border-sand-200 dark:border-stone-800 shadow-luxury space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gold-700 dark:text-gold-400 uppercase tracking-wider mb-1">
                <UserPlus className="w-4 h-4" />
                <span>Invite Family</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
                Grant Vault Access
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                Send an encrypted invite link so loved ones can view or contribute memories.
              </p>
            </div>

            <form onSubmit={handleQuickInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Family Member Email
                </label>
                <input
                  type="email"
                  placeholder="e.g. maya.family@gmail.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Access Level
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setInviteRole('Viewer')}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                      inviteRole === 'Viewer'
                        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-transparent shadow-sm'
                        : 'bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-600'
                    }`}
                  >
                    Viewer (Read Only)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInviteRole('Editor')}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                      inviteRole === 'Editor'
                        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-transparent shadow-sm'
                        : 'bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-600'
                    }`}
                  >
                    Editor (Can Add Memories)
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-xs text-stone-950 bg-gold-400 hover:bg-gold-300 transition-transform active:scale-95 shadow-md flex items-center justify-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Send Invitation</span>
              </button>
            </form>

            <div className="pt-4 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Full cryptographic access logs and revocation controls available in settings.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
