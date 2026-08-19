import React, { useState } from 'react';
import {
  ArrowLeft,
  FolderKanban,
  Users,
  Sparkles,
  Activity,
  Settings as SettingsIcon,
  Plus,
  Trash2,
  Share2,
  CheckCircle2,
  Clock,
  Layers,
  Cpu,
  Download,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge, Modal } from '../components/common/UIComponents';

export const ProjectDetails: React.FC = () => {
  const {
    projects,
    selectedProjectId,
    setCurrentScreen,
    deleteProject,
    teamMembers,
    images,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'team' | 'activity' | 'assets' | 'settings'>('overview');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [selectedInviteMemberId, setSelectedInviteMemberId] = useState(teamMembers[0]?.id || '');

  const project = projects.find((p) => p.id === selectedProjectId) || projects[0];

  if (!project) {
    return (
      <div className="p-12 text-center">
        <p className="text-slate-500">Project not found.</p>
        <Button variant="primary" size="md" onClick={() => setCurrentScreen('projects')} className="mt-4">
          Back to Projects
        </Button>
      </div>
    );
  }

  const usagePercent = Math.min(100, Math.round((project.tokensUsed / project.tokenLimit) * 100));

  const handleInviteToProject = () => {
    const memberToAdd = teamMembers.find((m) => m.id === selectedInviteMemberId);
    if (memberToAdd) {
      if (!project.teamMembers.some((m) => m.id === memberToAdd.id)) {
        project.teamMembers.push(memberToAdd);
        addToast('Member Assigned', `${memberToAdd.name} added to project`, 'success');
      } else {
        addToast('Already Assigned', `${memberToAdd.name} is already on this team`, 'info');
      }
    }
    setIsInviteModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb / Back */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentScreen('projects')}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Share2 className="w-3.5 h-3.5" />}
            onClick={() => addToast('Link Copied', 'Project workspace link copied', 'info')}
          >
            Share
          </Button>
          <Button
            variant="danger"
            size="sm"
            leftIcon={<Trash2 className="w-3.5 h-3.5" />}
            onClick={() => {
              deleteProject(project.id);
              setCurrentScreen('projects');
            }}
          >
            Delete
          </Button>
        </div>
      </div>

      {/* Project Banner Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0">
              <FolderKanban className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
                  {project.name}
                </h1>
                <Badge variant="primary" size="sm">
                  {project.category}
                </Badge>
                <Badge
                  variant={project.status === 'Active' ? 'emerald' : 'amber'}
                  size="sm"
                >
                  {project.status}
                </Badge>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                {project.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 self-start sm:self-center">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-full font-mono"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Token quota strip */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-slate-400 block text-[10px]">Tokens Consumed</span>
              <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">
                {(project.tokensUsed / 1000).toFixed(0)}k / {(project.tokenLimit / 1000).toFixed(0)}k ({usagePercent}%)
              </span>
            </div>
            <div className="w-32 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: `${usagePercent}%` }} />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-[10px]">Last active:</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300 font-mono">
              {project.createdAt}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
        {[
          { id: 'overview', label: 'Overview', icon: Activity },
          { id: 'team', label: 'Team Members', icon: Users, count: project.teamMembers.length },
          { id: 'assets', label: 'Generated Assets', icon: Sparkles, count: images.length },
          { id: 'activity', label: 'Audit Trail', icon: Clock },
          { id: 'settings', label: 'Configuration', icon: SettingsIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? 'bg-blue-800 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content Panels */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Pipeline Architecture
            </h3>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <p className="text-blue-500 font-bold">// Active Models in Pipeline</p>
              <p>• Nexora Pro v2.5 (Primary Reasoning Agent)</p>
              <p>• Nexora CodeMaster (AST Compiler & Validator)</p>
              <p>• Nexora Diffusion v3 (Asset Engine)</p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                Project Milestone Status
              </h4>
              <div className="space-y-2">
                {[
                  { name: 'Initial Dataset Tokenization', status: 'Completed', date: 'Feb 12' },
                  { name: 'Microservice API Ingestion Hook', status: 'Completed', date: 'Feb 14' },
                  { name: 'Production Stress Load Test', status: 'In Progress', date: 'Target Feb 20' },
                ].map((m, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{m.name}</span>
                    </div>
                    <span className="text-slate-400 font-mono">{m.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Assigned Team ({project.teamMembers.length})
            </h3>
            <div className="space-y-3">
              {project.teamMembers.map((m) => (
                <div key={m.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={m.avatar}
                      alt={m.name}
                      className="w-8 h-8 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{m.name}</p>
                      <p className="text-[10px] text-slate-400">{m.role}</p>
                    </div>
                  </div>
                  <Badge variant="primary" size="sm">
                    Active
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'team' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                Collaborating Engineers & Designers
              </h3>
              <p className="text-xs text-slate-500">Manage permissions and assignment for this workspace</p>
            </div>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setIsInviteModalOpen(true)}
            >
              Assign Member
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {project.teamMembers.map((m) => (
              <div key={m.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{m.name}</h4>
                    <p className="text-[10px] text-slate-400">{m.email}</p>
                    <span className="text-[10px] text-blue-500 font-semibold">{m.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'assets' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                Generated Visuals & Prompt Artifacts
              </h3>
              <p className="text-xs text-slate-500">Assets linked to this workspace</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentScreen('image-generator')}
            >
              Generate More
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            {images.slice(0, 4).map((img) => (
              <div key={img.id} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <img src={img.url} alt={img.prompt} className="w-full aspect-video object-cover" referrerPolicy="no-referrer" />
                <div className="p-2.5 bg-slate-50 dark:bg-slate-900">
                  <p className="text-[11px] text-slate-700 dark:text-slate-300 line-clamp-1">{img.prompt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
            Audit Activity Trail
          </h3>
          <div className="space-y-3">
            {[
              { text: 'Model pipeline updated to Nexora Pro v2.5', user: 'Pooja Sharma', time: '10 mins ago' },
              { text: 'API Gateway token limit expanded to 500,000', user: 'Elena Rostova', time: '2 hours ago' },
              { text: 'Initial repository connected', user: 'Marcus Vance', time: 'Yesterday' },
            ].map((act, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs">
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{act.text}</span>
                  <span className="text-slate-400 block text-[10px]">By {act.user}</span>
                </div>
                <span className="text-slate-400 font-mono">{act.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4 max-w-xl">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
            Workspace Configuration
          </h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Project Name
              </label>
              <input
                type="text"
                defaultValue={project.name}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Token Ceiling Limit
              </label>
              <input
                type="number"
                defaultValue={project.tokenLimit}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white font-mono"
              />
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={() => addToast('Settings Saved', 'Project configurations updated', 'success')}
            >
              Save Changes
            </Button>
          </div>
        </div>
      )}

      {/* Invite Member Modal */}
      <Modal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Assign Team Member to Project"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Workspace Member
            </label>
            <select
              value={selectedInviteMemberId}
              onChange={(e) => setSelectedInviteMemberId(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2.5 text-xs text-slate-800 dark:text-slate-200"
            >
              {teamMembers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.role}) — {m.email}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="md" onClick={() => setIsInviteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="md" onClick={handleInviteToProject}>
              Assign to Project
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
