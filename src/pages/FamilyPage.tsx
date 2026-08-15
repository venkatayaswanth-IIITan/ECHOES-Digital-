import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  HeartHandshake, 
  UserPlus, 
  ShieldCheck, 
  Trash2, 
  Edit3, 
  Mail, 
  Check, 
  Clock, 
  Lock 
} from 'lucide-react';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';

export const FamilyPage: React.FC = () => {
  const { familyMembers, inviteFamilyMember, updateFamilyMemberRole, removeFamilyMember } = useApp();
  
  const [isInviting, setIsInviting] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRelation, setInviteRelation] = useState('Brother');
  const [inviteRole, setInviteRole] = useState<'Editor' | 'Viewer'>('Viewer');

  const [memberToRemove, setMemberToRemove] = useState<string | null>(null);

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !inviteName.trim()) return;

    inviteFamilyMember({
      name: inviteName,
      email: inviteEmail,
      relationship: inviteRelation,
      role: inviteRole,
    });

    setIsInviting(false);
    setInviteName('');
    setInviteEmail('');
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400 mb-1">
            <HeartHandshake className="w-4 h-4" />
            <span>Collaborative Archiving</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
            Family Circle & Permissions
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Manage who can view, contribute, or edit memories in your family legacy archive.
          </p>
        </div>

        <button
          onClick={() => setIsInviting(!isInviting)}
          className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-md transition-all active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          <span>{isInviting ? 'Cancel' : 'Invite Family Member'}</span>
        </button>
      </div>

      {/* Invite Form Accordion */}
      {isInviting && (
        <div className="p-6 sm:p-8 rounded-3xl bg-sand-50/80 dark:bg-stone-900 border border-sand-200 dark:border-stone-800 shadow-luxury space-y-4">
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50">
            Send Encrypted Family Vault Invite
          </h3>

          <form onSubmit={handleSendInvite} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Maya Sharma"
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="maya@gmail.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Role & Permission
              </label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as any)}
                className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
              >
                <option value="Viewer">Viewer (Can View Only)</option>
                <option value="Editor">Editor (Can Upload Memories)</option>
              </select>
            </div>

            <button
              type="submit"
              className="py-2.5 px-5 rounded-xl font-bold text-xs text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm"
            >
              Send Invite
            </button>
          </form>
        </div>
      )}

      {/* Member Table / List */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-200/80 dark:border-stone-800 shadow-soft overflow-hidden">
        <div className="p-6 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
          <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
            Active Vault Members ({familyMembers.length})
          </h3>
          <span className="text-xs text-stone-500">Access Key: End-to-End Encrypted</span>
        </div>

        <div className="divide-y divide-stone-100 dark:divide-stone-800">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50/60 dark:hover:bg-stone-800/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-12 h-12 rounded-full object-cover border border-gold-300 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                      {member.name}
                    </h4>
                    {member.status === 'invited' && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                        Invitation Pending
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500">{member.email}</p>
                  <span className="text-[11px] text-stone-400 font-mono">
                    {member.relationship} • Joined {member.joinedDate}
                  </span>
                </div>
              </div>

              {/* Roles & Actions */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                <select
                  value={member.role}
                  disabled={member.role === 'Owner'}
                  onChange={(e) => updateFamilyMemberRole(member.id, e.target.value as any)}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-800 dark:text-stone-200 disabled:opacity-60"
                >
                  <option value="Owner">Owner (Full Admin)</option>
                  <option value="Editor">Editor (Add Memories)</option>
                  <option value="Viewer">Viewer (Read Only)</option>
                </select>

                {member.role !== 'Owner' && (
                  <button
                    onClick={() => setMemberToRemove(member.id)}
                    className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                    title="Revoke access"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security info */}
      <div className="p-6 rounded-3xl bg-sand-50/70 dark:bg-stone-900 border border-sand-200 dark:border-stone-800 flex items-start gap-4 text-xs text-stone-600 dark:text-stone-400">
        <ShieldCheck className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-stone-800 dark:text-stone-200">Familial Sovereignty:</strong> Only authorized family members with explicit invitations can view memories. You can modify permissions or revoke access at any time.
        </p>
      </div>

      {/* Remove Confirmation */}
      <ConfirmDialog
        isOpen={!!memberToRemove}
        title="Revoke Family Member Access"
        message="Are you sure you want to remove this family member? They will immediately lose access to all preserved memories and personas in this vault."
        confirmLabel="Revoke Access"
        isDestructive={true}
        onConfirm={() => {
          if (memberToRemove) removeFamilyMember(memberToRemove);
          setMemberToRemove(null);
        }}
        onCancel={() => setMemberToRemove(null)}
      />

    </div>
  );
};
