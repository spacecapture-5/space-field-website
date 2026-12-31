"use client";

import React, { useState, useSyncExternalStore } from 'react';
import { ClipboardList, Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import ToolWorkspaceHeading from './ToolWorkspaceHeading';

type TaskStatus = 'Pending' | 'In Progress' | 'Completed';
type InspectionStatus = 'Pending' | 'Completed';

interface Project {
  id: string;
  name: string;
  deadline: string;
  progress: number;
}

interface SiteTask {
  id: string;
  name: string;
  supervisor: string;
  status: TaskStatus;
}

interface Inspection {
  id: string;
  name: string;
  projectName: string;
  status: InspectionStatus;
}

interface DemoData {
  projects: Project[];
  tasks: SiteTask[];
  inspections: Inspection[];
}

const STORAGE_KEY = 'spacecapture:demo:construction-project-tracker:v1';
const TASK_STATUSES: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
const INSPECTION_STATUSES: InspectionStatus[] = ['Pending', 'Completed'];
const EMPTY_DATA: DemoData = { projects: [], tasks: [], inspections: [] };

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const clampProgress = (value: number) =>
  Number.isFinite(value) ? Math.min(100, Math.max(0, Math.round(value))) : 0;

const parseDemoData = (raw: string | null): DemoData => {
  if (!raw) return EMPTY_DATA;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return EMPTY_DATA;
    const record = parsed as Record<string, unknown>;
    const projects = Array.isArray(record.projects)
      ? record.projects.flatMap((item): Project[] => {
          if (!item || typeof item !== 'object') return [];
          const value = item as Record<string, unknown>;
          if (typeof value.id !== 'string' || typeof value.name !== 'string') return [];
          return [{
            id: value.id,
            name: value.name,
            deadline: typeof value.deadline === 'string' ? value.deadline : '',
            progress: clampProgress(Number(value.progress)),
          }];
        })
      : [];
    const tasks = Array.isArray(record.tasks)
      ? record.tasks.flatMap((item): SiteTask[] => {
          if (!item || typeof item !== 'object') return [];
          const value = item as Record<string, unknown>;
          if (typeof value.id !== 'string' || typeof value.name !== 'string') return [];
          return [{
            id: value.id,
            name: value.name,
            supervisor: typeof value.supervisor === 'string' ? value.supervisor : '',
            status: TASK_STATUSES.includes(value.status as TaskStatus) ? (value.status as TaskStatus) : 'Pending',
          }];
        })
      : [];
    const inspections = Array.isArray(record.inspections)
      ? record.inspections.flatMap((item): Inspection[] => {
          if (!item || typeof item !== 'object') return [];
          const value = item as Record<string, unknown>;
          if (typeof value.id !== 'string' || typeof value.name !== 'string') return [];
          return [{
            id: value.id,
            name: value.name,
            projectName: typeof value.projectName === 'string' ? value.projectName : '',
            status: INSPECTION_STATUSES.includes(value.status as InspectionStatus)
              ? (value.status as InspectionStatus)
              : 'Pending',
          }];
        })
      : [];
    return { projects, tasks, inspections };
  } catch {
    return EMPTY_DATA;
  }
};

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedData: DemoData | null = null;

const readSnapshot = (): DemoData => {
  if (typeof window === 'undefined') return EMPTY_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (cachedData && raw === cachedRaw) return cachedData;
    cachedRaw = raw;
    cachedData = parseDemoData(raw);
    return cachedData;
  } catch {
    return cachedData ?? EMPTY_DATA;
  }
};

const getServerSnapshot = (): DemoData => EMPTY_DATA;

const subscribe = (callback: () => void) => {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
};

const notify = () => {
  listeners.forEach((listener) => listener());
};

const writeData = (next: DemoData) => {
  cachedData = next;
  try {
    cachedRaw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, cachedRaw);
  } catch {
    cachedRaw = null;
  }
  notify();
};

const clearData = () => {
  cachedData = EMPTY_DATA;
  cachedRaw = null;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
  notify();
};

const subscribeMounted = () => () => {};
const getMounted = () => true;
const getNotMounted = () => false;
const useMounted = () => useSyncExternalStore(subscribeMounted, getMounted, getNotMounted);

const inputClass =
  'w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600';
const primaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700';
const secondaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700';
const cardClass = 'rounded-xl border border-slate-200 bg-white p-5';

export default function ConstructionProjectTracker() {
  const mounted = useMounted();
  const data = useSyncExternalStore(subscribe, readSnapshot, getServerSnapshot);
  const { projects, tasks, inspections } = data;

  const [projectForm, setProjectForm] = useState({ name: '', deadline: '', progress: '0' });
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [taskForm, setTaskForm] = useState({ name: '', supervisor: '', status: 'Pending' as TaskStatus });
  const [inspectionForm, setInspectionForm] = useState({
    name: '',
    projectName: '',
    status: 'Pending' as InspectionStatus,
  });
  const [notice, setNotice] = useState('');

  const updateData = (updater: (current: DemoData) => DemoData) => {
    writeData(updater(readSnapshot()));
  };

  const totalProjects = projects.length;
  const averageProgress = totalProjects
    ? Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / totalProjects)
    : 0;
  const pendingTasks = tasks.filter((task) => task.status === 'Pending').length;
  const pendingInspections = inspections.filter((inspection) => inspection.status === 'Pending').length;

  const handleProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = projectForm.name.trim();
    if (!name) return;
    const progress = clampProgress(Number(projectForm.progress));

    if (editingProjectId) {
      updateData((current) => ({
        ...current,
        projects: current.projects.map((project) =>
          project.id === editingProjectId
            ? { ...project, name, deadline: projectForm.deadline, progress }
            : project,
        ),
      }));
      setEditingProjectId(null);
      setNotice(`Updated project "${name}".`);
    } else {
      updateData((current) => ({
        ...current,
        projects: [
          ...current.projects,
          { id: createId(), name, deadline: projectForm.deadline, progress },
        ],
      }));
      setNotice(`Added project "${name}".`);
    }

    setProjectForm({ name: '', deadline: '', progress: '0' });
  };

  const startEditingProject = (project: Project) => {
    setEditingProjectId(project.id);
    setProjectForm({
      name: project.name,
      deadline: project.deadline,
      progress: String(project.progress),
    });
    setNotice(`Editing project "${project.name}".`);
  };

  const cancelEditingProject = () => {
    setEditingProjectId(null);
    setProjectForm({ name: '', deadline: '', progress: '0' });
    setNotice('');
  };

  const updateProjectProgress = (id: string, value: string) => {
    const progress = clampProgress(Number(value));
    updateData((current) => ({
      ...current,
      projects: current.projects.map((project) =>
        project.id === id ? { ...project, progress } : project,
      ),
    }));
  };

  const deleteProject = (project: Project) => {
    updateData((current) => ({
      ...current,
      projects: current.projects.filter((item) => item.id !== project.id),
    }));
    if (editingProjectId === project.id) cancelEditingProject();
    setNotice(`Removed project "${project.name}".`);
  };

  const handleTaskSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = taskForm.name.trim();
    if (!name) return;
    updateData((current) => ({
      ...current,
      tasks: [
        ...current.tasks,
        {
          id: createId(),
          name,
          supervisor: taskForm.supervisor.trim(),
          status: taskForm.status,
        },
      ],
    }));
    setTaskForm({ name: '', supervisor: '', status: 'Pending' });
    setNotice(`Added task "${name}".`);
  };

  const updateTask = (id: string, changes: Partial<Pick<SiteTask, 'supervisor' | 'status'>>) => {
    updateData((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (task.id === id ? { ...task, ...changes } : task)),
    }));
  };

  const deleteTask = (task: SiteTask) => {
    updateData((current) => ({
      ...current,
      tasks: current.tasks.filter((item) => item.id !== task.id),
    }));
    setNotice(`Removed task "${task.name}".`);
  };

  const handleInspectionSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = inspectionForm.name.trim();
    if (!name) return;
    updateData((current) => ({
      ...current,
      inspections: [
        ...current.inspections,
        {
          id: createId(),
          name,
          projectName: inspectionForm.projectName.trim(),
          status: inspectionForm.status,
        },
      ],
    }));
    setInspectionForm({ name: '', projectName: '', status: 'Pending' });
    setNotice(`Added inspection "${name}".`);
  };

  const updateInspectionStatus = (id: string, status: InspectionStatus) => {
    updateData((current) => ({
      ...current,
      inspections: current.inspections.map((inspection) =>
        inspection.id === id ? { ...inspection, status } : inspection,
      ),
    }));
  };

  const deleteInspection = (inspection: Inspection) => {
    updateData((current) => ({
      ...current,
      inspections: current.inspections.filter((item) => item.id !== inspection.id),
    }));
    setNotice(`Removed inspection "${inspection.name}".`);
  };

  const resetDemo = () => {
    if (!window.confirm('Reset all demo data? This clears projects, tasks, and inspections from this browser.')) {
      return;
    }
    clearData();
    setEditingProjectId(null);
    setProjectForm({ name: '', deadline: '', progress: '0' });
    setTaskForm({ name: '', supervisor: '', status: 'Pending' });
    setInspectionForm({ name: '', projectName: '', status: 'Pending' });
    setNotice('Demo data reset. All fields are empty.');
  };

  if (!mounted) {
    return (
      <div className="tool-panel mx-auto max-w-5xl overflow-hidden border border-slate-200 bg-white">
        <ToolWorkspaceHeading
          label="Construction project tracker"
          steps={['Add projects', 'Assign tasks', 'Track inspections']}
        />
        <p className="p-8 text-sm text-slate-600">Loading saved demo data…</p>
      </div>
    );
  }

  return (
    <div className="tool-panel mx-auto max-w-5xl overflow-hidden border border-slate-200 bg-white">
      <ToolWorkspaceHeading
        label="Construction project tracker"
        steps={['Add projects', 'Assign tasks', 'Track inspections']}
      />

      <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <ClipboardList className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Construction Project Tracker</h2>
            <p className="text-sm text-slate-600">
              No sign-up needed. Demo data is saved only in this browser.
            </p>
          </div>
        </div>
        <button type="button" onClick={resetDemo} className={secondaryButtonClass}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Demo
        </button>
      </div>

      <div className="space-y-8 p-6">
        <p className="sr-only" role="status" aria-live="polite">{notice}</p>
        {notice && (
          <p className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-sm text-blue-800" role="status">
            {notice}
          </p>
        )}

        <section aria-labelledby="overview-heading">
          <h3 id="overview-heading" className="sr-only">Project overview</h3>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className={`${cardClass} bg-slate-50`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total projects</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{totalProjects}</p>
            </div>
            <div className={`${cardClass} bg-slate-50`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Avg. progress</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{averageProgress}%</p>
            </div>
            <div className={`${cardClass} bg-slate-50`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pending tasks</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{pendingTasks}</p>
            </div>
            <div className={`${cardClass} bg-slate-50`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pending inspections</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{pendingInspections}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="projects-heading" className="space-y-4">
          <h3 id="projects-heading" className="text-lg font-bold text-slate-900">Projects</h3>
          <div className={`${cardClass} bg-slate-50`}>
            <p className="mb-4 text-sm font-semibold text-slate-900">
              {editingProjectId ? 'Edit project' : 'Add project'}
            </p>
            <form onSubmit={handleProjectSubmit} className="grid gap-4 md:grid-cols-[1.4fr_1fr_0.8fr_auto] md:items-end">
              <div>
                <label htmlFor="project-name" className="mb-1 block text-sm font-medium text-slate-700">
                  Project name
                </label>
                <input
                  id="project-name"
                  type="text"
                  required
                  placeholder="e.g. Riverside Apartments"
                  value={projectForm.name}
                  onChange={(event) => setProjectForm({ ...projectForm, name: event.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="project-deadline" className="mb-1 block text-sm font-medium text-slate-700">
                  Deadline
                </label>
                <input
                  id="project-deadline"
                  type="date"
                  required
                  value={projectForm.deadline}
                  onChange={(event) => setProjectForm({ ...projectForm, deadline: event.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="project-progress" className="mb-1 block text-sm font-medium text-slate-700">
                  Progress (%)
                </label>
                <input
                  id="project-progress"
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  required
                  value={projectForm.progress}
                  onChange={(event) => setProjectForm({ ...projectForm, progress: event.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="submit" className={primaryButtonClass}>
                  {editingProjectId ? <Pencil className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                  {editingProjectId ? 'Update Project' : 'Save Project'}
                </button>
                {editingProjectId && (
                  <button type="button" onClick={cancelEditingProject} className={secondaryButtonClass}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {projects.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
              No projects yet. Add your first project above.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="mobile-cards-table w-full min-w-[42rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-3 py-3">Project</th>
                    <th scope="col" className="px-3 py-3">Deadline</th>
                    <th scope="col" className="px-3 py-3">Progress</th>
                    <th scope="col" className="px-3 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id} className="border-b border-slate-100 last:border-0">
                      <td className="px-3 py-3 font-medium text-slate-900" data-label="Project">
                        {project.name}
                      </td>
                      <td className="px-3 py-3 text-slate-600" data-label="Deadline">
                        {project.deadline || '—'}
                      </td>
                      <td className="px-3 py-3" data-label="Progress">
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="1"
                            aria-label={`Progress for ${project.name}`}
                            value={project.progress}
                            onChange={(event) => updateProjectProgress(project.id, event.target.value)}
                            className="w-20 border border-slate-300 bg-white px-2 py-1 text-sm tabular-nums text-slate-900"
                          />
                          <span className="text-slate-600">%</span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right" data-label="Actions">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEditingProject(project)}
                            aria-label={`Edit project ${project.name}`}
                            className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProject(project)}
                            aria-label={`Delete project ${project.name}`}
                            className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section aria-labelledby="tasks-heading" className="space-y-4">
          <h3 id="tasks-heading" className="text-lg font-bold text-slate-900">Task assignment</h3>
          <div className={`${cardClass} bg-slate-50`}>
            <p className="mb-4 text-sm font-semibold text-slate-900">Add task</p>
            <form onSubmit={handleTaskSubmit} className="grid gap-4 md:grid-cols-[1.4fr_1fr_0.9fr_auto] md:items-end">
              <div>
                <label htmlFor="task-name" className="mb-1 block text-sm font-medium text-slate-700">
                  Task name
                </label>
                <input
                  id="task-name"
                  type="text"
                  required
                  placeholder="e.g. Inspect formwork"
                  value={taskForm.name}
                  onChange={(event) => setTaskForm({ ...taskForm, name: event.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="task-supervisor" className="mb-1 block text-sm font-medium text-slate-700">
                  Supervisor name
                </label>
                <input
                  id="task-supervisor"
                  type="text"
                  required
                  placeholder="e.g. A. Patel"
                  value={taskForm.supervisor}
                  onChange={(event) => setTaskForm({ ...taskForm, supervisor: event.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="task-status" className="mb-1 block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  id="task-status"
                  value={taskForm.status}
                  onChange={(event) => setTaskForm({ ...taskForm, status: event.target.value as TaskStatus })}
                  className={inputClass}
                >
                  {TASK_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className={primaryButtonClass}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Task
              </button>
            </form>
          </div>

          {tasks.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
              No tasks yet. Assign a task to a site supervisor above.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="mobile-cards-table w-full min-w-[42rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-3 py-3">Task</th>
                    <th scope="col" className="px-3 py-3">Supervisor</th>
                    <th scope="col" className="px-3 py-3">Status</th>
                    <th scope="col" className="px-3 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id} className="border-b border-slate-100 last:border-0">
                      <td className="px-3 py-3 font-medium text-slate-900" data-label="Task">
                        {task.name}
                      </td>
                      <td className="px-3 py-3" data-label="Supervisor">
                        <input
                          type="text"
                          aria-label={`Supervisor for ${task.name}`}
                          placeholder="Assign supervisor"
                          value={task.supervisor}
                          onChange={(event) => updateTask(task.id, { supervisor: event.target.value })}
                          className="w-full min-w-[9rem] border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900"
                        />
                      </td>
                      <td className="px-3 py-3" data-label="Status">
                        <select
                          aria-label={`Status for ${task.name}`}
                          value={task.status}
                          onChange={(event) => updateTask(task.id, { status: event.target.value as TaskStatus })}
                          className="w-full min-w-[8rem] border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900"
                        >
                          {TASK_STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-3 py-3 text-right" data-label="Actions">
                        <button
                          type="button"
                          onClick={() => deleteTask(task)}
                          aria-label={`Delete task ${task.name}`}
                          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section aria-labelledby="inspections-heading" className="space-y-4">
          <h3 id="inspections-heading" className="text-lg font-bold text-slate-900">Inspection tracking</h3>
          <div className={`${cardClass} bg-slate-50`}>
            <p className="mb-4 text-sm font-semibold text-slate-900">Add inspection</p>
            <form onSubmit={handleInspectionSubmit} className="grid gap-4 md:grid-cols-[1.3fr_1.3fr_0.9fr_auto] md:items-end">
              <div>
                <label htmlFor="inspection-name" className="mb-1 block text-sm font-medium text-slate-700">
                  Inspection name
                </label>
                <input
                  id="inspection-name"
                  type="text"
                  required
                  placeholder="e.g. Foundation inspection"
                  value={inspectionForm.name}
                  onChange={(event) => setInspectionForm({ ...inspectionForm, name: event.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="inspection-project" className="mb-1 block text-sm font-medium text-slate-700">
                  Project name
                </label>
                <input
                  id="inspection-project"
                  type="text"
                  list="tracker-project-names"
                  required
                  placeholder="e.g. Riverside Apartments"
                  value={inspectionForm.projectName}
                  onChange={(event) => setInspectionForm({ ...inspectionForm, projectName: event.target.value })}
                  className={inputClass}
                />
                <datalist id="tracker-project-names">
                  {projects.map((project) => (
                    <option key={project.id} value={project.name} />
                  ))}
                </datalist>
              </div>
              <div>
                <label htmlFor="inspection-status" className="mb-1 block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  id="inspection-status"
                  value={inspectionForm.status}
                  onChange={(event) =>
                    setInspectionForm({ ...inspectionForm, status: event.target.value as InspectionStatus })
                  }
                  className={inputClass}
                >
                  {INSPECTION_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className={primaryButtonClass}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Inspection
              </button>
            </form>
          </div>

          {inspections.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
              No inspections yet. Add an inspection to monitor its status.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="mobile-cards-table w-full min-w-[40rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-3 py-3">Inspection</th>
                    <th scope="col" className="px-3 py-3">Project</th>
                    <th scope="col" className="px-3 py-3">Status</th>
                    <th scope="col" className="px-3 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inspections.map((inspection) => (
                    <tr key={inspection.id} className="border-b border-slate-100 last:border-0">
                      <td className="px-3 py-3 font-medium text-slate-900" data-label="Inspection">
                        {inspection.name}
                      </td>
                      <td className="px-3 py-3 text-slate-600" data-label="Project">
                        {inspection.projectName || '—'}
                      </td>
                      <td className="px-3 py-3" data-label="Status">
                        <select
                          aria-label={`Status for ${inspection.name}`}
                          value={inspection.status}
                          onChange={(event) =>
                            updateInspectionStatus(inspection.id, event.target.value as InspectionStatus)
                          }
                          className="w-full min-w-[8rem] border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900"
                        >
                          {INSPECTION_STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-3 py-3 text-right" data-label="Actions">
                        <button
                          type="button"
                          onClick={() => deleteInspection(inspection)}
                          aria-label={`Delete inspection ${inspection.name}`}
                          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
          Anonymous demo data is stored in your browser&apos;s localStorage and is kept separate from
          SpaceCapture customer records. Use Reset Demo to clear it at any time.
        </p>
      </div>
    </div>
  );
}
