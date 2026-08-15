import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Sparkles, 
  Upload, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Mic, 
  Heart, 
  BookOpen, 
  FileText, 
  Image as ImageIcon,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

export const CreatePerson: React.FC = () => {
  const navigate = useNavigate();
  const { addPersona } = useApp();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Basic
    name: '',
    relationship: 'Grandmother',
    birthYear: 1950,
    passingYear: 2022,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    tagline: '',
    
    // Step 2: Personality
    biography: '',
    personalityTraits: ['Warm & Gentle', 'Storyteller', 'Generous'],
    traitInput: '',
    favoritePhrase: '',
    favoriteMusic: '',
    favoritePlace: '',
    speakingStyle: 'Warm, thoughtful, pauses often to reflect, asks how your day went.',

    // Step 3: Memories
    initialMemoryTitle: 'Sunday Family Feasts in the Garden',
    initialMemoryYear: 1995,
    initialMemoryStory: 'She would wake before sunrise to knead dough and prepare spiced tea for everyone.',
    initialMemoryUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',

    // Step 4: Voice
    voiceUploaded: true,
    voiceSampleName: 'Casserole_Recipe_Story_1998.mp3',

    // Step 5: Consent
    consentAuthorized: false,
    consentAiDisclosure: false,
    consentFamilyNotification: false,
  });

  const photoPresets = [
    { label: 'Elder Matriarch', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80' },
    { label: 'Elder Patriarch', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
    { label: 'Younger Artist', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80' },
    { label: 'Father / Mentor', url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80' },
  ];

  const handleAddTrait = () => {
    if (formData.traitInput.trim()) {
      setFormData({
        ...formData,
        personalityTraits: [...formData.personalityTraits, formData.traitInput.trim()],
        traitInput: '',
      });
    }
  };

  const handleRemoveTrait = (index: number) => {
    setFormData({
      ...formData,
      personalityTraits: formData.personalityTraits.filter((_, i) => i !== index),
    });
  };

  const handleNext = () => {
    if (currentStep === 1 && !formData.name.trim()) return;
    setCurrentStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleFinish = () => {
    if (!formData.consentAuthorized || !formData.consentAiDisclosure) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#DEC06B', '#B09264', '#7A6856', '#FAF7F2'],
        });
      } catch (e) {
        // ignore
      }

      const created = addPersona({
        name: formData.name,
        relationship: formData.relationship,
        birthYear: Number(formData.birthYear) || 1950,
        passingYear: Number(formData.passingYear) || undefined,
        avatar: formData.avatar,
        coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        tagline: formData.tagline || `Beloved ${formData.relationship} whose legacy continues to guide our family.`,
        biography: formData.biography || `${formData.name} was a cherished cornerstone of our family, known for warmth, wisdom, and enduring love.`,
        personalityTraits: formData.personalityTraits,
        favoriteThings: {
          phrase: formData.favoritePhrase ? `“${formData.favoritePhrase}”` : undefined,
          music: formData.favoriteMusic || undefined,
          place: formData.favoritePlace || undefined,
        },
        speakingStyle: formData.speakingStyle,
        voiceStatus: formData.voiceUploaded ? 'ready' : 'unconfigured',
        voiceSampleUrl: formData.voiceUploaded ? 'https://cdn.freesound.org/previews/563/563914_11861866-lq.mp3' : undefined,
      });

      setIsSubmitting(false);
      navigate(`/people/${created.id}`);
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Top Breadcrumb & Step progress */}
      <div>
        <button
          onClick={() => navigate('/people')}
          className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 dark:hover:text-white mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to My People
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400">
              New Memorial Persona
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
              Create a Digital Memory
            </h1>
          </div>

          <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-sand-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 self-start">
            Step {currentStep} of 5
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-stone-200 dark:bg-stone-800 rounded-full mt-4 overflow-hidden">
          <div
            className="h-full bg-gold-400 transition-all duration-300"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Indicators Header */}
      <div className="grid grid-cols-5 gap-2 text-center text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
        <span className={currentStep >= 1 ? 'text-gold-700 dark:text-gold-400' : ''}>1. Basic Info</span>
        <span className={currentStep >= 2 ? 'text-gold-700 dark:text-gold-400' : ''}>2. Personality</span>
        <span className={currentStep >= 3 ? 'text-gold-700 dark:text-gold-400' : ''}>3. Memories</span>
        <span className={currentStep >= 4 ? 'text-gold-700 dark:text-gold-400' : ''}>4. Voice</span>
        <span className={currentStep >= 5 ? 'text-gold-700 dark:text-gold-400' : ''}>5. Consent</span>
      </div>

      {/* Main Wizard Form Card */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-200/80 dark:border-stone-800 shadow-luxury">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Basic Information */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
                  Step 1: Basic Information
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Tell us who you are honoring and preserving.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Meera Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Relationship to You *
                  </label>
                  <select
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                  >
                    <option value="Grandmother">Grandmother</option>
                    <option value="Grandfather">Grandfather</option>
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                    <option value="Sister">Sister</option>
                    <option value="Brother">Brother</option>
                    <option value="Partner / Spouse">Partner / Spouse</option>
                    <option value="Dear Friend">Dear Friend</option>
                    <option value="Mentor">Mentor</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Birth Year
                  </label>
                  <input
                    type="number"
                    value={formData.birthYear}
                    onChange={(e) => setFormData({ ...formData, birthYear: Number(e.target.value) })}
                    className="w-full px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Passing Year (Optional)
                  </label>
                  <input
                    type="number"
                    value={formData.passingYear}
                    onChange={(e) => setFormData({ ...formData, passingYear: Number(e.target.value) })}
                    className="w-full px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              {/* Profile Photo Selector & Presets */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                  Profile Portrait Photo
                </label>
                <div className="flex items-center gap-4 mb-3">
                  <img
                    src={formData.avatar}
                    alt="Preview"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-gold-400 shadow-md shrink-0"
                  />
                  <input
                    type="url"
                    placeholder="Paste image URL..."
                    value={formData.avatar}
                    onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                    className="flex-1 px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {photoPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData({ ...formData, avatar: preset.url })}
                      className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] text-stone-700 dark:text-stone-300 hover:bg-gold-100 border border-stone-200 dark:border-stone-700"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Tagline / Essence
                </label>
                <input
                  type="text"
                  placeholder="e.g. Master gardener, keeper of family recipes, and gentle mentor."
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 2: Personality */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
                  Step 2: Personality & Voice Style
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  How did they speak? What values, phrases, and habits defined them?
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Biography & Life Story
                </label>
                <textarea
                  rows={3}
                  placeholder="Where did they grow up? What did they dedicate their career or days to?"
                  value={formData.biography}
                  onChange={(e) => setFormData({ ...formData, biography: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                />
              </div>

              {/* Personality Traits */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Personality Traits
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="e.g. Witty, Philosophical, Patient..."
                    value={formData.traitInput}
                    onChange={(e) => setFormData({ ...formData, traitInput: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTrait())}
                    className="flex-1 px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                  />
                  <button
                    type="button"
                    onClick={handleAddTrait}
                    className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs font-semibold"
                  >
                    Add Trait
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.personalityTraits.map((t, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-sand-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200"
                    >
                      {t}
                      <button
                        type="button"
                        onClick={() => handleRemoveTrait(idx)}
                        className="text-stone-400 hover:text-stone-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Favorite Things */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Signature Saying or Phrase
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Look for the silver lining in every cloud."
                    value={formData.favoritePhrase}
                    onChange={(e) => setFormData({ ...formData, favoritePhrase: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Beloved Place or Sanctuary
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. The morning porch in autumn."
                    value={formData.favoritePlace}
                    onChange={(e) => setFormData({ ...formData, favoritePlace: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Speaking & Communication Style
                </label>
                <input
                  type="text"
                  value={formData.speakingStyle}
                  onChange={(e) => setFormData({ ...formData, speakingStyle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 3: Initial Memories */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
                  Step 3: Foundational Memory Seed
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Add at least one initial preserved memory to ground the simulation.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Memory Title
                </label>
                <input
                  type="text"
                  value={formData.initialMemoryTitle}
                  onChange={(e) => setFormData({ ...formData, initialMemoryTitle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Memory Narrative / Description
                </label>
                <textarea
                  rows={3}
                  value={formData.initialMemoryStory}
                  onChange={(e) => setFormData({ ...formData, initialMemoryStory: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Year of Memory
                  </label>
                  <input
                    type="number"
                    value={formData.initialMemoryYear}
                    onChange={(e) => setFormData({ ...formData, initialMemoryYear: Number(e.target.value) })}
                    className="w-full px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Photograph URL
                  </label>
                  <input
                    type="url"
                    value={formData.initialMemoryUrl}
                    onChange={(e) => setFormData({ ...formData, initialMemoryUrl: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Voice Recording */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
                  Step 4: Voice Recording Upload (Optional)
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Upload audio clips, voicemails, or home video audio to enable neural acoustic synthesis.
                </p>
              </div>

              <div className="p-8 rounded-3xl border-2 border-dashed border-stone-300 dark:border-stone-700 bg-sand-50/50 dark:bg-stone-800/40 text-center flex flex-col items-center justify-center">
                <div className="p-4 rounded-full bg-gold-100 dark:bg-stone-700 text-gold-700 dark:text-gold-300 mb-3">
                  <Mic className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {formData.voiceUploaded ? formData.voiceSampleName : 'Drag and drop audio file'}
                </h4>
                <p className="text-xs text-stone-500 mt-1">
                  MP3, WAV, M4A or cassette digitizations up to 50MB
                </p>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, voiceUploaded: true })}
                  className="mt-4 px-4 py-2 rounded-xl bg-white dark:bg-stone-700 border border-stone-200 dark:border-stone-600 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:bg-stone-100 shadow-sm"
                >
                  {formData.voiceUploaded ? 'Audio Sample Verified (Ready)' : 'Choose Audio File'}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-stone-100 dark:bg-stone-800/60 text-xs text-stone-600 dark:text-stone-400 space-y-1">
                <p className="font-semibold text-stone-800 dark:text-stone-200">Neural voice privacy guarantee:</p>
                <p>Voice weights are strictly isolated to this personal persona archive and never shared with commercial training models.</p>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Consent & Disclosures */}
          {currentStep === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Ethical Authorization</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
                  Step 5: Familial Consent & AI Disclosure
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Please confirm the following ethical affirmations before initializing the memorial persona.
                </p>
              </div>

              <div className="space-y-4">
                {/* Agreement 1 */}
                <label className="flex items-start gap-3.5 p-4 rounded-2xl bg-sand-50/80 dark:bg-stone-800/80 border border-sand-200 dark:border-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.consentAuthorized}
                    onChange={(e) => setFormData({ ...formData, consentAuthorized: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-stone-900 dark:text-stone-100 block">
                      Authority & Authorization *
                    </span>
                    <span className="text-stone-600 dark:text-stone-400 leading-relaxed block mt-0.5">
                      I certify that I am a family member, authorized executor, or loved one with rightful permission to create this memory archive.
                    </span>
                  </div>
                </label>

                {/* Agreement 2 */}
                <label className="flex items-start gap-3.5 p-4 rounded-2xl bg-sand-50/80 dark:bg-stone-800/80 border border-sand-200 dark:border-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.consentAiDisclosure}
                    onChange={(e) => setFormData({ ...formData, consentAiDisclosure: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-stone-900 dark:text-stone-100 block">
                      AI Simulation Transparency *
                    </span>
                    <span className="text-stone-600 dark:text-stone-400 leading-relaxed block mt-0.5">
                      I understand that interactive chats and voice readings are AI simulations grounded in preserved memories, not literal consciousness.
                    </span>
                  </div>
                </label>

                {/* Agreement 3 */}
                <label className="flex items-start gap-3.5 p-4 rounded-2xl bg-sand-50/80 dark:bg-stone-800/80 border border-sand-200 dark:border-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.consentFamilyNotification}
                    onChange={(e) => setFormData({ ...formData, consentFamilyNotification: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-stone-900 dark:text-stone-100 block">
                      Family Circle Privacy
                    </span>
                    <span className="text-stone-600 dark:text-stone-400 leading-relaxed block mt-0.5">
                      Keep this persona private to authorized family members and prevent public search engine indexing.
                    </span>
                  </div>
                </label>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-8 mt-8 border-t border-stone-200 dark:border-stone-800">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={currentStep === 1 && !formData.name.trim()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm transition-all active:scale-95 disabled:opacity-50"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={!formData.consentAuthorized || !formData.consentAiDisclosure || isSubmitting}
              className="flex items-center gap-2 px-7 py-3 rounded-xl text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-glow-gold transition-all active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                  <span>Synthesizing Memory Persona...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Create Digital Memory</span>
                </>
              )}
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
