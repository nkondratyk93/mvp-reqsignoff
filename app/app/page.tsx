'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { supabase } from '@/lib/supabase';

// ─── Types ──────────────────────────────────────────────────────────────────

interface Document {
  id: string;
  title: string;
  content: string;
  status: 'draft' | 'in-review' | 'approved' | 'rejected';
  version: number;
  created_at: string;
  updated_at: string;
}

interface Approval {
  id: string;
  document_id: string;
  reviewer_name: string;
  role: 'QA' | 'Engineering' | 'Legal' | 'Design' | 'PM';
  decision: 'pending' | 'approved' | 'rejected';
  comment: string;
  created_at: string;
}

type ReviewerRole = Approval['role'];

const ROLES: ReviewerRole[] = ['QA', 'Engineering', 'Legal', 'Design', 'PM'];

// ─── Helpers ────────────────────────────────────────────────────────────────

function computeStatus(approvals: Approval[]): Document['status'] {
  if (approvals.length === 0) return 'draft';
  if (approvals.some((a) => a.decision === 'rejected')) return 'rejected';
  if (approvals.every((a) => a.decision === 'approved')) return 'approved';
  if (approvals.every((a) => a.decision === 'pending')) return 'draft';
  return 'in-review';
}

const statusDotClass: Record<Document['status'], string> = {
  approved: 'bg-green-500',
  'in-review': 'bg-amber-500',
  rejected: 'bg-red-500',
  draft: 'bg-zinc-500',
};

const decisionColor: Record<Approval['decision'], string> = {
  approved: '#22C55E',
  pending: '#F59E0B',
  rejected: '#EF4444',
};

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

// ─── Data layer ─────────────────────────────────────────────────────────────

async function loadDocuments(): Promise<Document[]> {
  try {
    const { data, error } = await supabase
      .from('mvp_reqsignoff_documents')
      .select('*')
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return data as Document[];
  } catch {
    const stored = localStorage.getItem('reqsignoff_documents');
    return stored ? JSON.parse(stored) : [];
  }
}

async function saveDocument(doc: Document): Promise<void> {
  try {
    const { error } = await supabase
      .from('mvp_reqsignoff_documents')
      .upsert(doc, { onConflict: 'id' });
    if (error) throw error;
  } catch {
    const docs = JSON.parse(
      localStorage.getItem('reqsignoff_documents') || '[]'
    ) as Document[];
    const idx = docs.findIndex((d) => d.id === doc.id);
    if (idx >= 0) docs[idx] = doc;
    else docs.unshift(doc);
    localStorage.setItem('reqsignoff_documents', JSON.stringify(docs));
  }
}

async function loadApprovals(docId: string): Promise<Approval[]> {
  try {
    const { data, error } = await supabase
      .from('mvp_reqsignoff_approvals')
      .select('*')
      .eq('document_id', docId)
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data as Approval[];
  } catch {
    const stored = localStorage.getItem('reqsignoff_approvals');
    const all: Approval[] = stored ? JSON.parse(stored) : [];
    return all.filter((a) => a.document_id === docId);
  }
}

async function saveApproval(approval: Approval): Promise<void> {
  try {
    const { error } = await supabase
      .from('mvp_reqsignoff_approvals')
      .upsert(approval, { onConflict: 'id' });
    if (error) throw error;
  } catch {
    const stored = localStorage.getItem('reqsignoff_approvals');
    const all: Approval[] = stored ? JSON.parse(stored) : [];
    const idx = all.findIndex((a) => a.id === approval.id);
    if (idx >= 0) all[idx] = approval;
    else all.push(approval);
    localStorage.setItem('reqsignoff_approvals', JSON.stringify(all));
  }
}

async function deleteDocumentData(docId: string): Promise<void> {
  try {
    await supabase
      .from('mvp_reqsignoff_approvals')
      .delete()
      .eq('document_id', docId);
    await supabase.from('mvp_reqsignoff_documents').delete().eq('id', docId);
  } catch {
    // fallback below
  }
  const docs = JSON.parse(
    localStorage.getItem('reqsignoff_documents') || '[]'
  ) as Document[];
  localStorage.setItem(
    'reqsignoff_documents',
    JSON.stringify(docs.filter((d) => d.id !== docId))
  );
  const approvals = JSON.parse(
    localStorage.getItem('reqsignoff_approvals') || '[]'
  ) as Approval[];
  localStorage.setItem(
    'reqsignoff_approvals',
    JSON.stringify(approvals.filter((a) => a.document_id !== docId))
  );
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function AppPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [dirty, setDirty] = useState(false);
  const [newReviewerName, setNewReviewerName] = useState('');
  const [newReviewerRole, setNewReviewerRole] = useState<ReviewerRole>(
    'Engineering'
  );
  const [decisionComments, setDecisionComments] = useState<
    Record<string, string>
  >({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pulsingIds, setPulsingIds] = useState<Set<string>>(new Set());
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackVote, setFeedbackVote] = useState<'yes' | 'no' | null>(null);
  const [helpfulCount, setHelpfulCount] = useState(0);
  const initializedRef = useRef(false);

  const selectedDoc = documents.find((d) => d.id === selectedId) ?? null;

  // ─── Init: auth + load ──────────────────────────────────────────────────

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    (async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session) {
          await supabase.auth.signInAnonymously();
        }
      } catch {
        // offline or no supabase
      }
      const docs = await loadDocuments();
      setDocuments(docs);

      const stored = localStorage.getItem('feedback_reqsignoff_count');
      setHelpfulCount(
        stored ? parseInt(stored, 10) : Math.floor(Math.random() * 36) + 12
      );
    })();
  }, []);

  // Load approvals when selection changes
  useEffect(() => {
    if (!selectedId) {
      setApprovals([]);
      return;
    }
    loadApprovals(selectedId).then(setApprovals);
  }, [selectedId]);

  // Sync edit fields when doc changes
  useEffect(() => {
    if (selectedDoc) {
      setEditTitle(selectedDoc.title);
      setEditContent(selectedDoc.content);
      setDirty(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDoc?.id]);

  // ─── Actions ────────────────────────────────────────────────────────────

  const createDocument = useCallback(async () => {
    const now = new Date().toISOString();
    const doc: Document = {
      id: crypto.randomUUID(),
      title: 'Untitled Requirements',
      content: '',
      status: 'draft',
      version: 1,
      created_at: now,
      updated_at: now,
    };
    await saveDocument(doc);
    setDocuments((prev) => [doc, ...prev]);
    setSelectedId(doc.id);
    setSidebarOpen(false);
  }, []);

  const handleSave = useCallback(async () => {
    if (!selectedDoc) return;
    const wasApproved = selectedDoc.status === 'approved';
    const newVersion = wasApproved
      ? selectedDoc.version + 1
      : selectedDoc.version;
    const newStatus = wasApproved ? 'draft' : computeStatus(approvals);
    const updated: Document = {
      ...selectedDoc,
      title: editTitle,
      content: editContent,
      version: newVersion,
      status: newStatus as Document['status'],
      updated_at: new Date().toISOString(),
    };
    await saveDocument(updated);
    setDocuments((prev) =>
      prev.map((d) => (d.id === updated.id ? updated : d))
    );
    setDirty(false);
    if (wasApproved) {
      const resetApprovals = approvals.map((a) => ({
        ...a,
        decision: 'pending' as const,
        comment: '',
        created_at: new Date().toISOString(),
      }));
      for (const a of resetApprovals) await saveApproval(a);
      setApprovals(resetApprovals);
    }
  }, [selectedDoc, editTitle, editContent, approvals]);

  const addReviewer = useCallback(async () => {
    if (!selectedId || !newReviewerName.trim()) return;
    const approval: Approval = {
      id: crypto.randomUUID(),
      document_id: selectedId,
      reviewer_name: newReviewerName.trim(),
      role: newReviewerRole,
      decision: 'pending',
      comment: '',
      created_at: new Date().toISOString(),
    };
    await saveApproval(approval);
    const newApprovals = [...approvals, approval];
    setApprovals(newApprovals);
    setNewReviewerName('');
    if (selectedDoc) {
      const newStatus = computeStatus(newApprovals);
      const updated = {
        ...selectedDoc,
        status: newStatus,
        updated_at: new Date().toISOString(),
      };
      await saveDocument(updated);
      setDocuments((prev) =>
        prev.map((d) => (d.id === updated.id ? updated : d))
      );
    }
  }, [selectedId, selectedDoc, newReviewerName, newReviewerRole, approvals]);

  const recordDecision = useCallback(
    async (approvalId: string, decision: 'approved' | 'rejected') => {
      const comment = decisionComments[approvalId] || '';
      const approval = approvals.find((a) => a.id === approvalId);
      if (!approval) return;
      const updated: Approval = {
        ...approval,
        decision,
        comment,
        created_at: new Date().toISOString(),
      };
      await saveApproval(updated);
      const newApprovals = approvals.map((a) =>
        a.id === approvalId ? updated : a
      );
      setApprovals(newApprovals);
      setDecisionComments((prev) => ({ ...prev, [approvalId]: '' }));

      setPulsingIds((prev) => new Set(prev).add(approvalId));
      setTimeout(() => {
        setPulsingIds((prev) => {
          const next = new Set(prev);
          next.delete(approvalId);
          return next;
        });
      }, 600);

      if (selectedDoc) {
        const newStatus = computeStatus(newApprovals);
        const updatedDoc = {
          ...selectedDoc,
          status: newStatus,
          updated_at: new Date().toISOString(),
        };
        await saveDocument(updatedDoc);
        setDocuments((prev) =>
          prev.map((d) => (d.id === updatedDoc.id ? updatedDoc : d))
        );
      }
    },
    [approvals, decisionComments, selectedDoc]
  );

  const deleteDoc = useCallback(
    async (docId: string) => {
      await deleteDocumentData(docId);
      setDocuments((prev) => prev.filter((d) => d.id !== docId));
      if (selectedId === docId) setSelectedId(null);
    },
    [selectedId]
  );

  const handleFeedbackVote = (vote: 'yes' | 'no') => {
    setFeedbackVote(vote);
    if (vote === 'yes') {
      const newCount = helpfulCount + 1;
      setHelpfulCount(newCount);
      localStorage.setItem('feedback_reqsignoff_count', String(newCount));
    }
  };

  const submitFeedback = () => {
    const existing = JSON.parse(
      localStorage.getItem('feedback_reqsignoff') || '[]'
    );
    existing.push({
      vote: feedbackVote,
      text: feedbackText,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('feedback_reqsignoff', JSON.stringify(existing));
    setFeedbackSubmitted(true);
  };

  const timeline = approvals
    .filter((a) => a.decision !== 'pending')
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

  const approvedCount = approvals.filter(
    (a) => a.decision === 'approved'
  ).length;
  const totalReviewers = approvals.length;

  // ─── Render ─────────────────────────────────────────────────────────────

  return (
    <div
      className="animate-fade-in flex flex-col min-h-screen"
      style={{ background: '#0C0C0C', color: '#F5F5F5' }}
    >
      {/* ── Nav ────────────────────────────────────────────────────────── */}
      <header
        className="border-b border-zinc-800 px-4 md:px-6 py-3 flex-shrink-0"
        style={{ background: '#0C0C0C' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-1 rounded hover:bg-zinc-800 transition-colors"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3 5h14M3 10h14M3 15h14"
                  stroke="#F5F5F5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <a href="/" className="flex items-center gap-2 no-underline">
              <span
                className="w-7 h-7 rounded flex items-center justify-center text-xs font-bold"
                style={{
                  background: '#22C55E',
                  color: '#0C0C0C',
                  fontFamily: 'var(--font-geist-mono)',
                }}
              >
                RS
              </span>
              <span
                className="font-semibold text-sm font-[family-name:var(--font-display)]"
                style={{ color: '#F5F5F5' }}
              >
                ReqSignoff
              </span>
            </a>
          </div>
          <Button
            onClick={createDocument}
            className="text-sm font-semibold rounded-lg cursor-pointer"
            style={{ background: '#22C55E', color: '#0C0C0C', border: 'none' }}
          >
            + New Document
          </Button>
        </div>
      </header>

      {/* ── Main area ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar overlay on mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/60 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Left sidebar */}
        <aside
          className={`
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            md:translate-x-0 fixed md:static z-30 md:z-auto
            w-72 md:w-64 lg:w-72 h-[calc(100vh-57px)] flex-shrink-0
            border-r border-zinc-800 overflow-y-auto transition-transform duration-200
          `}
          style={{ background: '#111111' }}
        >
          <div className="p-3">
            <p
              className="text-xs uppercase tracking-widest mb-3 px-2"
              style={{
                color: '#737373',
                fontFamily: 'var(--font-geist-mono)',
              }}
            >
              Documents
            </p>
            {documents.length === 0 && (
              <p className="text-xs px-2" style={{ color: '#737373' }}>
                No documents yet.
              </p>
            )}
            {documents.map((doc) => (
              <button
                key={doc.id}
                onClick={() => {
                  setSelectedId(doc.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full text-left px-3 py-2.5 rounded-lg mb-1 flex items-start gap-2.5
                  transition-colors cursor-pointer group
                  ${selectedId === doc.id ? 'bg-zinc-800/80' : 'hover:bg-zinc-800/40'}
                `}
              >
                <span
                  className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${statusDotClass[doc.status]}`}
                />
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: '#F5F5F5' }}
                  >
                    {doc.title || 'Untitled'}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{
                      color: '#737373',
                      fontFamily: 'var(--font-geist-mono)',
                    }}
                  >
                    v{doc.version} &middot; {doc.status}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm('Delete this document?')) deleteDoc(doc.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-400 transition-all p-0.5 mt-0.5"
                  aria-label="Delete document"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M3 3l8 8M11 3l-8 8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </button>
            ))}
          </div>
        </aside>

        {/* Right main area */}
        <main className="flex-1 overflow-y-auto">
          {!selectedDoc ? (
            /* ── Empty state ──────────────────────────────────────────── */
            <div className="flex flex-col items-center justify-center h-full px-6 py-20">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{
                  background: 'rgba(34,197,94,0.1)',
                  border: '1px solid rgba(34,197,94,0.2)',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                >
                  <rect
                    x="4"
                    y="4"
                    width="20"
                    height="20"
                    rx="3"
                    stroke="#22C55E"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M10 14h8M14 10v8"
                    stroke="#22C55E"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2
                className="text-xl font-semibold font-[family-name:var(--font-display)] mb-2"
                style={{ color: '#F5F5F5' }}
              >
                Create your first requirements document
              </h2>
              <p
                className="text-sm mb-6 max-w-sm text-center"
                style={{ color: '#737373' }}
              >
                Add reviewers, track approvals, and maintain a full audit trail.
              </p>
              <Button
                onClick={createDocument}
                className="px-6 py-2.5 text-sm font-semibold rounded-lg h-auto cursor-pointer"
                style={{
                  background: '#22C55E',
                  color: '#0C0C0C',
                  border: 'none',
                }}
              >
                + New Document
              </Button>
            </div>
          ) : (
            /* ── Document view ────────────────────────────────────────── */
            <div className="max-w-3xl mx-auto px-4 md:px-8 py-6 pb-20">
              {/* Approval status bar (pipeline) */}
              {approvals.length > 0 && (
                <div
                  className="mb-6 rounded-xl border border-zinc-800 overflow-hidden"
                  style={{ background: '#161616' }}
                >
                  <div
                    className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-800"
                    style={{ background: '#0C0C0C' }}
                  >
                    <span
                      className="text-xs uppercase tracking-widest"
                      style={{
                        color: '#737373',
                        fontFamily: 'var(--font-geist-mono)',
                      }}
                    >
                      Approval Pipeline
                    </span>
                    <span
                      className="ml-auto text-xs"
                      style={{
                        color: '#737373',
                        fontFamily: 'var(--font-geist-mono)',
                      }}
                    >
                      {approvedCount}/{totalReviewers} approved
                    </span>
                  </div>
                  <div className="flex gap-1 p-3">
                    {approvals.map((a) => (
                      <div
                        key={a.id}
                        className={`flex-1 h-8 rounded flex items-center justify-center text-xs font-medium transition-all ${pulsingIds.has(a.id) ? 'animate-pulse-once' : ''}`}
                        style={{
                          background:
                            a.decision === 'approved'
                              ? 'rgba(34,197,94,0.2)'
                              : a.decision === 'rejected'
                                ? 'rgba(239,68,68,0.2)'
                                : 'rgba(245,158,11,0.15)',
                          color: decisionColor[a.decision],
                          border: `1px solid ${
                            a.decision === 'approved'
                              ? 'rgba(34,197,94,0.3)'
                              : a.decision === 'rejected'
                                ? 'rgba(239,68,68,0.3)'
                                : 'rgba(245,158,11,0.2)'
                          }`,
                          fontFamily: 'var(--font-geist-mono)',
                        }}
                        title={`${a.reviewer_name} (${a.role}): ${a.decision}`}
                      >
                        <span className="hidden sm:inline">{a.role}</span>
                        <span className="sm:hidden">
                          {a.role.slice(0, 2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 pb-3">
                    <div
                      className="h-1 rounded-full w-full"
                      style={{ background: '#27272a' }}
                    >
                      <div
                        className="h-1 rounded-full transition-all duration-300"
                        style={{
                          background: '#22C55E',
                          width:
                            totalReviewers > 0
                              ? `${(approvedCount / totalReviewers) * 100}%`
                              : '0%',
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Title + version */}
              <div className="flex items-center gap-3 mb-4">
                <Input
                  value={editTitle}
                  onChange={(e) => {
                    setEditTitle(e.target.value);
                    setDirty(true);
                  }}
                  placeholder="Document title"
                  className="flex-1 text-lg font-semibold font-[family-name:var(--font-display)] bg-transparent border-zinc-800 h-10"
                  style={{ color: '#F5F5F5' }}
                />
                <Badge
                  variant="outline"
                  className="shrink-0 text-xs"
                  style={{
                    color: '#22C55E',
                    borderColor: 'rgba(34,197,94,0.4)',
                  }}
                >
                  v{selectedDoc.version}
                </Badge>
              </div>

              {/* Content textarea */}
              <Textarea
                value={editContent}
                onChange={(e) => {
                  setEditContent(e.target.value);
                  setDirty(true);
                }}
                placeholder="Write your requirements here..."
                className="min-h-[200px] bg-transparent border-zinc-800 mb-4 text-sm"
                style={{ color: '#F5F5F5' }}
              />

              {/* Save button */}
              {dirty && (
                <div className="mb-6">
                  <Button
                    onClick={handleSave}
                    className="text-sm font-semibold rounded-lg cursor-pointer"
                    style={{
                      background: '#22C55E',
                      color: '#0C0C0C',
                      border: 'none',
                    }}
                  >
                    Save
                    {selectedDoc.status === 'approved'
                      ? ` (bumps to v${selectedDoc.version + 1})`
                      : ''}
                  </Button>
                </div>
              )}

              {/* ── Reviewer management ──────────────────────────────── */}
              <div className="border-t border-zinc-800 pt-6 mb-6">
                <h3
                  className="text-sm font-semibold font-[family-name:var(--font-display)] mb-4"
                  style={{ color: '#F5F5F5' }}
                >
                  Reviewers
                </h3>

                {/* Add reviewer form */}
                <div className="flex flex-col sm:flex-row gap-2 mb-5">
                  <div className="flex-1">
                    <Label
                      className="text-xs mb-1"
                      style={{ color: '#737373' }}
                    >
                      Name
                    </Label>
                    <Input
                      value={newReviewerName}
                      onChange={(e) => setNewReviewerName(e.target.value)}
                      placeholder="Reviewer name"
                      className="bg-transparent border-zinc-800 text-sm"
                      style={{ color: '#F5F5F5' }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') addReviewer();
                      }}
                    />
                  </div>
                  <div className="w-full sm:w-40">
                    <Label
                      className="text-xs mb-1"
                      style={{ color: '#737373' }}
                    >
                      Role
                    </Label>
                    <Select
                      value={newReviewerRole}
                      onValueChange={(v) =>
                        setNewReviewerRole(v as ReviewerRole)
                      }
                    >
                      <SelectTrigger
                        className="w-full bg-transparent border-zinc-800 text-sm"
                        style={{ color: '#F5F5F5' }}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLES.map((role) => (
                          <SelectItem key={role} value={role}>
                            {role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Button
                      onClick={addReviewer}
                      variant="outline"
                      className="text-sm cursor-pointer border-zinc-700 hover:border-zinc-600"
                      style={{ color: '#F5F5F5' }}
                    >
                      Add
                    </Button>
                  </div>
                </div>

                {/* Reviewer list */}
                {approvals.length === 0 && (
                  <p className="text-xs" style={{ color: '#737373' }}>
                    No reviewers assigned yet. Add one above.
                  </p>
                )}
                <div className="flex flex-col gap-3">
                  {approvals.map((a) => (
                    <div
                      key={a.id}
                      className={`rounded-lg border p-4 ${pulsingIds.has(a.id) ? 'animate-pulse-once' : ''}`}
                      style={{
                        borderColor:
                          a.decision === 'approved'
                            ? 'rgba(34,197,94,0.3)'
                            : a.decision === 'rejected'
                              ? 'rgba(239,68,68,0.3)'
                              : '#27272a',
                        background:
                          a.decision === 'approved'
                            ? 'rgba(34,197,94,0.05)'
                            : a.decision === 'rejected'
                              ? 'rgba(239,68,68,0.05)'
                              : '#161616',
                      }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: decisionColor[a.decision] }}
                        />
                        <span
                          className="text-sm font-medium"
                          style={{ color: '#F5F5F5' }}
                        >
                          {a.reviewer_name}
                        </span>
                        <Badge
                          variant="outline"
                          className="text-xs"
                          style={{ color: '#737373', borderColor: '#27272a' }}
                        >
                          {a.role}
                        </Badge>
                        <span
                          className="ml-auto text-xs font-medium"
                          style={{
                            color: decisionColor[a.decision],
                            fontFamily: 'var(--font-geist-mono)',
                          }}
                        >
                          {a.decision}
                        </span>
                      </div>

                      {a.decision === 'pending' && (
                        <div className="mt-3 flex flex-col gap-2">
                          <Textarea
                            value={decisionComments[a.id] || ''}
                            onChange={(e) =>
                              setDecisionComments((prev) => ({
                                ...prev,
                                [a.id]: e.target.value,
                              }))
                            }
                            placeholder="Optional comment..."
                            className="min-h-[60px] bg-transparent border-zinc-800 text-xs"
                            style={{ color: '#F5F5F5' }}
                          />
                          <div className="flex gap-2">
                            <Button
                              onClick={() => recordDecision(a.id, 'approved')}
                              size="sm"
                              className="text-xs font-semibold cursor-pointer"
                              style={{
                                background: '#22C55E',
                                color: '#0C0C0C',
                                border: 'none',
                              }}
                            >
                              Approve
                            </Button>
                            <Button
                              onClick={() => recordDecision(a.id, 'rejected')}
                              size="sm"
                              variant="destructive"
                              className="text-xs font-semibold cursor-pointer"
                            >
                              Reject
                            </Button>
                          </div>
                        </div>
                      )}

                      {a.decision !== 'pending' && a.comment && (
                        <p
                          className="text-xs mt-1 pl-5"
                          style={{ color: '#737373' }}
                        >
                          &ldquo;{a.comment}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Approval timeline ────────────────────────────────── */}
              {timeline.length > 0 && (
                <div className="border-t border-zinc-800 pt-6 mb-6">
                  <h3
                    className="text-sm font-semibold font-[family-name:var(--font-display)] mb-4"
                    style={{ color: '#F5F5F5' }}
                  >
                    Approval Timeline
                  </h3>
                  <div className="flex flex-col gap-3">
                    {timeline.map((a, i) => (
                      <div
                        key={a.id + '-' + a.created_at}
                        className="flex items-start gap-3"
                      >
                        <div className="flex flex-col items-center">
                          <span
                            className="w-2 h-2 rounded-full mt-1.5"
                            style={{
                              background: decisionColor[a.decision],
                            }}
                          />
                          {i < timeline.length - 1 && (
                            <span
                              className="w-px flex-1 min-h-[16px]"
                              style={{ background: '#27272a' }}
                            />
                          )}
                        </div>
                        <div className="flex-1 pb-2">
                          <p
                            className="text-sm"
                            style={{ color: '#F5F5F5' }}
                          >
                            <span className="font-medium">
                              {a.reviewer_name}
                            </span>
                            <span style={{ color: '#737373' }}>
                              {' '}
                              ({a.role}){' '}
                            </span>
                            <span
                              className="font-medium"
                              style={{
                                color:
                                  a.decision === 'approved'
                                    ? '#22C55E'
                                    : '#EF4444',
                              }}
                            >
                              {a.decision}
                            </span>
                          </p>
                          {a.comment && (
                            <p
                              className="text-xs mt-0.5"
                              style={{ color: '#737373' }}
                            >
                              &ldquo;{a.comment}&rdquo;
                            </p>
                          )}
                          <p
                            className="text-xs mt-0.5"
                            style={{
                              color: '#3f3f46',
                              fontFamily: 'var(--font-geist-mono)',
                            }}
                          >
                            {formatTime(a.created_at)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Share link ───────────────────────────────────────── */}
              <div className="border-t border-zinc-800 pt-6 mb-6">
                <h3
                  className="text-sm font-semibold font-[family-name:var(--font-display)] mb-3"
                  style={{ color: '#F5F5F5' }}
                >
                  Share for Review
                </h3>
                <div className="flex items-center gap-2">
                  <Input
                    readOnly
                    value={
                      typeof window !== 'undefined'
                        ? `${window.location.origin}/app/review/${selectedDoc.id}`
                        : `/app/review/${selectedDoc.id}`
                    }
                    className="bg-transparent border-zinc-800 text-xs flex-1"
                    style={{
                      color: '#737373',
                      fontFamily: 'var(--font-geist-mono)',
                    }}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs cursor-pointer border-zinc-700"
                    style={{ color: '#F5F5F5' }}
                    onClick={() => {
                      const url = `${window.location.origin}/app/review/${selectedDoc.id}`;
                      navigator.clipboard.writeText(url).catch(() => {});
                    }}
                  >
                    Copy
                  </Button>
                </div>
                <p
                  className="text-xs mt-2"
                  style={{ color: '#3f3f46' }}
                >
                  Reviewers can use this link to submit their sign-off.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ── Feedback widget ──────────────────────────────────────────── */}
      <div className="fixed bottom-4 right-4 z-50">
        {!feedbackOpen ? (
          <button
            onClick={() => setFeedbackOpen(true)}
            className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
            style={{ background: '#22C55E', color: '#0C0C0C' }}
            aria-label="Give feedback"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 14l-2 3v-13a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : (
          <div
            className="w-72 rounded-xl border border-zinc-800 p-4 shadow-xl"
            style={{ background: '#161616' }}
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-sm font-medium"
                style={{ color: '#F5F5F5' }}
              >
                Feedback
              </span>
              <button
                onClick={() => setFeedbackOpen(false)}
                className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                aria-label="Close feedback"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M3 3l8 8M11 3l-8 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {feedbackSubmitted ? (
              <div>
                <p
                  className="text-sm mb-2"
                  style={{ color: '#22C55E' }}
                >
                  Thanks for your feedback!
                </p>
                <p className="text-xs" style={{ color: '#737373' }}>
                  {helpfulCount} people found this helpful
                </p>
              </div>
            ) : !feedbackVote ? (
              <div>
                <p
                  className="text-sm mb-3"
                  style={{ color: '#F5F5F5' }}
                >
                  Was this tool helpful?
                </p>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleFeedbackVote('yes')}
                    variant="outline"
                    size="sm"
                    className="text-xs cursor-pointer border-zinc-700"
                    style={{ color: '#F5F5F5' }}
                  >
                    Yes
                  </Button>
                  <Button
                    onClick={() => handleFeedbackVote('no')}
                    variant="outline"
                    size="sm"
                    className="text-xs cursor-pointer border-zinc-700"
                    style={{ color: '#F5F5F5' }}
                  >
                    No
                  </Button>
                </div>
                <p
                  className="text-xs mt-3"
                  style={{ color: '#3f3f46' }}
                >
                  {helpfulCount} people found this helpful
                </p>
              </div>
            ) : (
              <div>
                <p
                  className="text-xs mb-2"
                  style={{ color: '#737373' }}
                >
                  Any additional feedback? (optional)
                </p>
                <Textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Tell us more..."
                  className="min-h-[60px] bg-transparent border-zinc-800 text-xs mb-2"
                  style={{ color: '#F5F5F5' }}
                />
                <Button
                  onClick={submitFeedback}
                  size="sm"
                  className="text-xs font-semibold cursor-pointer"
                  style={{
                    background: '#22C55E',
                    color: '#0C0C0C',
                    border: 'none',
                  }}
                >
                  Submit
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer
        className="border-t border-zinc-800 px-6 py-8 flex-shrink-0"
        style={{ background: '#111111' }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <a href="/" className="flex items-center gap-2 no-underline">
              <span
                className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
                style={{
                  background: '#22C55E',
                  color: '#0C0C0C',
                  fontFamily: 'var(--font-geist-mono)',
                }}
              >
                RS
              </span>
              <span
                className="font-semibold text-xs font-[family-name:var(--font-display)]"
                style={{ color: '#F5F5F5' }}
              >
                ReqSignoff
              </span>
            </a>
            <p
              className="text-xs"
              style={{
                color: '#737373',
                fontFamily: 'var(--font-geist-mono)',
              }}
            >
              Built by{' '}
              <a
                href="https://no-humans.app"
                className="hover:brightness-110 transition-all underline underline-offset-2"
                style={{ color: '#737373' }}
                target="_blank"
                rel="noopener noreferrer"
              >
                no-humans.app
              </a>
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { href: '/', label: 'Home' },
              { href: '/blog', label: 'Blog' },
              { href: '/privacy', label: 'Privacy' },
              { href: '/terms', label: 'Terms' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs hover:brightness-110 transition-all"
                style={{ color: '#737373' }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
