import React, { useLayoutEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import {
  createTask,
  deleteTask,
  fetchAcceptedTasks,
  fetchMyTasks,
  updateTask,
} from '../services/taskService';
import type { TaskDetail } from '../types/taskTypes';
import axios from 'axios';
import RatingModal from '../components/RatingModal';

const TASK_STATUSES = ['OPEN', 'IN_PROGRESS', 'FINISHED', 'COMPLETED', 'CANCELLED', 'EXPIRED'] as const;

const CLOSED_STATUSES = new Set(['COMPLETED', 'CANCELLED', 'EXPIRED']);

const emptyForm = () => ({
  title: '',
  description: '',
  reward: '0',
  status: 'OPEN' as string,
  category: 'Other',
  location: '',
  urgent: false,
});

const Tasks: React.FC = () => {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') === 'accepted' ? 'accepted' : 'posted';

  const [formMode, setFormMode] = useState<'idle' | 'create' | 'edit'>(() => {
    if (typeof window === 'undefined') return 'idle';
    const p = new URLSearchParams(window.location.search);
    return p.get('new') === '1' ? 'create' : 'idle';
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [ratingTask, setRatingTask] = useState<TaskDetail | null>(null);

  const { data: tasks = [], isLoading, error } = useQuery({
    queryKey: ['myTasks'],
    queryFn: fetchMyTasks,
    enabled: tab === 'posted',
  });

  const {
    data: acceptedTasks = [],
    isLoading: loadingAccepted,
    error: errorAccepted,
  } = useQuery({
    queryKey: ['myAcceptedTasks'],
    queryFn: fetchAcceptedTasks,
    enabled: tab === 'accepted',
  });

  /** Strip `new=1` from URL and force posted tab; form opens via initial state when `new=1`. */
  useLayoutEffect(() => {
    if (searchParams.get('new') !== '1') return;
    const next = new URLSearchParams(searchParams);
    next.set('tab', 'posted');
    next.delete('new');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const setTab = (t: 'posted' | 'accepted') => {
    if (formMode !== 'idle') return;
    const next = new URLSearchParams(searchParams);
    next.set('tab', t);
    setSearchParams(next, { replace: true });
  };

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ['myTasks'] });
    void queryClient.invalidateQueries({ queryKey: ['myAcceptedTasks'] });
    void queryClient.invalidateQueries({ queryKey: ['dashboardData'] });
  };

  const createMut = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      setFormMode('idle');
      setForm(emptyForm());
      setFormError('');
      void invalidate();
    },
    onError: (e: unknown) => setFormError(resolveError(e)),
  });

  const updateMut = useMutation({
    mutationFn: ({ id, body }: { id: number; body: Parameters<typeof updateTask>[1] }) =>
      updateTask(id, body),
    onSuccess: (_, variables) => {
      setFormMode('idle');
      setEditingId(null);
      setForm(emptyForm());
      setFormError('');
      void invalidate();
      
      // If the task was just marked COMPLETED by the poster, show the rating modal
      if (variables.body.status === 'COMPLETED') {
        // Find the task in the list to get names/IDs
        const taskObj = tasks.find(t => t.id === variables.id);
        if (taskObj && taskObj.doerId) {
          setRatingTask(taskObj);
        }
      }
    },
    onError: (e: unknown) => setFormError(resolveError(e)),
  });

  const deleteMut = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => void invalidate(),
    onError: (e: unknown) => alert(resolveError(e)),
  });

  const openCreate = () => {
    setFormMode('create');
    setEditingId(null);
    setForm(emptyForm());
    setFormError('');
  };

  const openEdit = (t: TaskDetail) => {
    setFormMode('edit');
    setEditingId(t.id);
    setForm({
      title: t.title,
      description: t.description ?? '',
      reward: String(t.reward ?? 0),
      status: t.status,
      category: t.category ?? 'Other',
      location: t.location ?? '',
      urgent: !!t.urgent,
    });
    setFormError('');
  };

  const cancelForm = () => {
    setFormMode('idle');
    setEditingId(null);
    setForm(emptyForm());
    setFormError('');
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const reward = Number.parseInt(form.reward, 10);
    if (Number.isNaN(reward) || reward < 0) {
      setFormError('Reward must be a non-negative whole number (karma points).');
      return;
    }
    if (formMode === 'create') {
      createMut.mutate({
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        reward,
        category: form.category,
        location: form.location.trim() || undefined,
        urgent: form.urgent,
      });
    } else if (formMode === 'edit' && editingId != null) {
      updateMut.mutate({
        id: editingId,
        body: {
          title: form.title.trim(),
          description: form.description.trim() || undefined,
          reward,
          status: form.status,
          category: form.category,
          location: form.location.trim() || undefined,
          urgent: form.urgent,
        },
      });
    }
  };

  const handleDelete = (t: TaskDetail) => {
    if (!window.confirm(`Delete “${t.title}”? This cannot be undone.`)) return;
    deleteMut.mutate(t.id);
  };

  const saving = createMut.isPending || updateMut.isPending;

  const subheading =
    tab === 'accepted'
      ? 'Tasks you are doing for others—rewards and status come from the poster.'
      : 'Post work, set a karma reward, and manage what you have shared.';

  return (
    <AuthLayout heading="Tasks" subheading={subheading}>
      <div className="auth-card dashboard-card tasks-page-card">
        <div className="tasks-page-toolbar">
          <Link to="/dashboard" className="tasks-back-link">
            <ArrowLeft size={18} />
            Dashboard
          </Link>
          <div className="tasks-toolbar-right">
            {tab === 'posted' &&
              (formMode === 'idle' ? (
                <button type="button" className="btn-primary tasks-toolbar-btn" onClick={openCreate}>
                  <Plus size={20} />
                  New task
                </button>
              ) : (
                <button type="button" className="logout-btn" onClick={cancelForm}>
                  Cancel
                </button>
              ))}
          </div>
        </div>

        <div className="tasks-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'posted'}
            className={`tasks-tab ${tab === 'posted' ? 'tasks-tab-active' : ''}`}
            onClick={() => setTab('posted')}
            disabled={formMode !== 'idle'}
          >
            Posted by me
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'accepted'}
            className={`tasks-tab ${tab === 'accepted' ? 'tasks-tab-active' : ''}`}
            onClick={() => setTab('accepted')}
            disabled={formMode !== 'idle'}
          >
            Accepted by me
          </button>
        </div>

        {tab === 'posted' && (formMode === 'create' || formMode === 'edit') && (
          <form className="tasks-form" onSubmit={submitForm}>
            <h2 className="auth-title tasks-form-title">
              {formMode === 'create' ? 'Create task' : 'Update task'}
            </h2>
            <p className="auth-subtitle tasks-form-subtitle">
              Set the title, optional details, and how many karma points you are offering.
            </p>

            <div className="form-group">
              <label htmlFor="task-title">Title</label>
              <input
                id="task-title"
                className="form-input"
                style={{ paddingLeft: '1rem' }}
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                required
                maxLength={200}
                placeholder="e.g. Help moving boxes Saturday"
              />
            </div>

            <div className="form-group">
              <label htmlFor="task-desc">Description (optional)</label>
              <textarea
                id="task-desc"
                className="form-input tasks-textarea"
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                maxLength={4000}
                rows={4}
                placeholder="What do you need, where, and when?"
              />
            </div>

            <div className="form-group-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="task-category">Category</label>
                <select
                  id="task-category"
                  className="form-input tasks-select"
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                >
                  {['Academic', 'Delivery', 'Logistics', 'Digital', 'Other'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="task-location">Location (optional)</label>
                <input
                  id="task-location"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  placeholder="e.g. Library, Mess"
                />
              </div>
            </div>

            <div className="form-group checkbox-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
              <input
                id="task-urgent"
                type="checkbox"
                checked={form.urgent}
                onChange={(e) => setForm((f) => ({ ...f, urgent: e.target.checked }))}
              />
              <label htmlFor="task-urgent" style={{ margin: 0, fontWeight: 'bold', color: '#ef4444' }}>Mark as Urgent</label>
            </div>

            <div className="form-group">
              <label htmlFor="task-reward">Reward (karma points)</label>
              <input
                id="task-reward"
                type="number"
                min={0}
                step={1}
                className="form-input"
                style={{ paddingLeft: '1rem' }}
                value={form.reward}
                onChange={(e) => setForm((f) => ({ ...f, reward: e.target.value }))}
                required
              />
            </div>

            {formMode === 'edit' && (
              <div className="form-group">
                <label htmlFor="task-status">Status</label>
                <select
                  id="task-status"
                  className="form-input tasks-select"
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                >
                  {TASK_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {formError && <div className="error-message">{formError}</div>}

            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? <Loader2 className="dashboard-page-spinner" size={22} /> : null}
              {formMode === 'create' ? 'Post task' : 'Save changes'}
            </button>
          </form>
        )}

        {tab === 'posted' && (
          <div className="tasks-list-section">
            <h2 className="section-title">My posted tasks</h2>
            {isLoading && (
              <p className="tasks-muted">
                <Loader2 className="dashboard-page-spinner" size={24} style={{ display: 'inline' }} />{' '}
                Loading…
              </p>
            )}
            {error && <div className="error-message">{resolveError(error)}</div>}
            {!isLoading && !error && tasks.length === 0 && (
              <p className="tasks-muted">You have not posted any tasks yet. Create one to get started.</p>
            )}
            <ul className="tasks-list">
              {tasks.map((t) => (
                <li key={t.id} className="tasks-list-item">
                  <div className="tasks-list-main">
                    <h3 className="tasks-list-title">{t.title}</h3>
                    {t.description && <p className="tasks-list-desc">{t.description}</p>}
                    <div className="tasks-list-meta">
                      <span className="reward-badge">{t.reward} KP</span>
                      <span
                        className={`status-badge status-${t.status.toLowerCase().replace(/_/g, '-')}`}
                      >
                        {t.status.replace(/_/g, ' ')}
                      </span>
                      {t.createdAt && (
                        <span className="date-text">{new Date(t.createdAt).toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                  <div className="tasks-list-actions">
                    <button
                      type="button"
                      className="tasks-icon-btn"
                      title="Edit task"
                      onClick={() => openEdit(t)}
                      disabled={formMode !== 'idle' || CLOSED_STATUSES.has(t.status)}
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      type="button"
                      className="tasks-icon-btn tasks-icon-btn-danger"
                      title="Delete task"
                      onClick={() => handleDelete(t)}
                      disabled={deleteMut.isPending || t.status !== 'OPEN'}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <p className="tasks-hint">
              You can only delete tasks that are still <strong>open</strong> and unassigned. Edit to change the reward
              anytime before the task is closed.
            </p>
          </div>
        )}

        {tab === 'accepted' && (
          <div className="tasks-list-section">
            <h2 className="section-title">Tasks I accepted</h2>
            {loadingAccepted && (
              <p className="tasks-muted">
                <Loader2 className="dashboard-page-spinner" size={24} style={{ display: 'inline' }} />{' '}
                Loading…
              </p>
            )}
            {errorAccepted && (
              <div className="error-message">{resolveError(errorAccepted)}</div>
            )}
            {!loadingAccepted && !errorAccepted && acceptedTasks.length === 0 && (
              <p className="tasks-muted">You have not accepted any tasks yet.</p>
            )}
            <ul className="tasks-list">
              {acceptedTasks.map((t) => (
                <li key={t.id} className="tasks-list-item">
                  <div className="tasks-list-main">
                    <h3 className="tasks-list-title">{t.title}</h3>
                    {t.description && <p className="tasks-list-desc">{t.description}</p>}
                    <div className="tasks-list-meta">
                      <span className="reward-badge">{t.reward} KP</span>
                      <span
                        className={`status-badge status-${t.status.toLowerCase().replace(/_/g, '-')}`}
                      >
                        {t.status.replace(/_/g, ' ')}
                      </span>
                      {t.createdAt && (
                        <span className="date-text">{new Date(t.createdAt).toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {ratingTask && ratingTask.doerId && (
          <RatingModal
            taskId={ratingTask.id}
            revieweeId={ratingTask.doerId}
            revieweeName={ratingTask.doerName || 'the doer'}
            onClose={() => setRatingTask(null)}
            onSuccess={() => {
              alert('Thank you for rating!');
              void invalidate();
            }}
          />
        )}
      </div>
    </AuthLayout>
  );
};

function resolveError(e: unknown): string {
  if (axios.isAxiosError(e)) {
    const d = e.response?.data;
    if (typeof d === 'string') return d;
    if (d && typeof d === 'object' && 'message' in d && typeof (d as { message: string }).message === 'string') {
      return (d as { message: string }).message;
    }
    return e.message || 'Request failed';
  }
  if (e instanceof Error) return e.message;
  return 'Something went wrong';
}

export default Tasks;
