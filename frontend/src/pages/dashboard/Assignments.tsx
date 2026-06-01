import { useEffect, useState, useRef } from 'react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';

interface IAssignment {
  _id: string;
  title: string;
  instructions: string;
  dueDate: string;
  moduleTitle: string;
  course: string;
}

interface ISubmission {
  _id: string;
  assignment: IAssignment;
  fileUrl: string;
  status: 'submitted' | 'graded';
  grade?: number;
  feedback?: string;
  createdAt: string;
}

interface AssignmentWithSubmission extends IAssignment {
  submission?: ISubmission;
}

export const Assignments = () => {
  const { user } = useAuthStore();
  const [assignments, setAssignments] = useState<AssignmentWithSubmission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [error, setError] = useState('');
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    const fetchAll = async () => {
      try {
        // 1. Get enrolled courses via dashboard
        const dashRes = await api.get('/users/me/dashboard');
        const enrolledCourses: { _id: string }[] = dashRes.data.enrolledCourses || [];

        // 2. Fetch assignments for each enrolled course
        const assignmentPromises = enrolledCourses.map((c) =>
          api.get(`/assignments/course/${c._id}`).then((r) => r.data as IAssignment[]).catch(() => [])
        );
        const assignmentArrays = await Promise.all(assignmentPromises);
        const allAssignments: IAssignment[] = ([] as IAssignment[]).concat(...assignmentArrays);

        // 3. Fetch student's submissions
        const subRes = await api.get('/assignments/my-submissions');
        const submissions: ISubmission[] = subRes.data;

        // 4. Merge: attach submission to each assignment
        const merged: AssignmentWithSubmission[] = allAssignments.map((a) => ({
          ...a,
          submission: submissions.find((s) => s.assignment?._id === a._id || (s.assignment as unknown as string) === a._id),
        }));

        setAssignments(merged);
      } catch (err) {
        console.error('Failed to load assignments', err);
        setError('Failed to load assignments. Make sure you are enrolled in at least one course.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleSubmit = async (assignmentId: string) => {
    const input = fileInputRefs.current[assignmentId];
    if (!input?.files?.[0]) {
      alert('Please select a file first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', input.files[0]);

    setUploading(assignmentId);
    setUploadSuccess(null);
    try {
      await api.post(`/assignments/${assignmentId}/submit`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setUploadSuccess(assignmentId);
      // Refresh assignments to show new status
      const subRes = await api.get('/assignments/my-submissions');
      const submissions: ISubmission[] = subRes.data;
      setAssignments((prev) =>
        prev.map((a) => ({
          ...a,
          submission: submissions.find(
            (s) => s.assignment?._id === a._id || (s.assignment as unknown as string) === a._id
          ),
        }))
      );
    } catch (err) {
      const e = err as { response?: { data?: { message?: string } } };
      alert(e.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(null);
    }
  };

  const getDueStatus = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) return { label: 'OVERDUE', color: 'text-error border-error bg-error/10' };
    if (diffDays === 0) return { label: 'DUE TODAY', color: 'text-error border-error bg-error/10' };
    if (diffDays <= 3) return { label: `IN ${diffDays} DAYS`, color: 'text-data-yellow border-data-yellow bg-data-yellow/10' };
    return { label: `IN ${diffDays} DAYS`, color: 'text-neon-cyan border-neon-cyan/50 bg-neon-cyan/10' };
  };

  const getStatusBadge = (submission?: ISubmission) => {
    if (!submission) return { label: 'PENDING', color: 'text-on-surface-variant border-border-glass bg-surface-container-highest' };
    if (submission.status === 'graded') return { label: 'GRADED', color: 'text-neon-cyan border-neon-cyan/50 bg-neon-cyan/10' };
    return { label: 'SUBMITTED', color: 'text-electric-purple border-electric-purple/50 bg-electric-purple/10' };
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-on-surface-variant">Loading assignments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="material-symbols-outlined text-neon-cyan text-3xl">assignment</span>
          <h2 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
            My Assignments
          </h2>
        </div>
        <p className="text-on-surface-variant font-body-md text-body-md max-w-2xl">
          Track your coursework, submit your projects, and view instructor feedback all in one place.
        </p>
      </section>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total', value: assignments.length, icon: 'task_alt', color: 'text-on-surface' },
          { label: 'Pending', value: assignments.filter(a => !a.submission).length, icon: 'pending', color: 'text-on-surface-variant' },
          { label: 'Submitted', value: assignments.filter(a => a.submission?.status === 'submitted').length, icon: 'upload_file', color: 'text-electric-purple' },
          { label: 'Graded', value: assignments.filter(a => a.submission?.status === 'graded').length, icon: 'grade', color: 'text-neon-cyan' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-sm p-4 text-center">
            <span className={`material-symbols-outlined text-2xl ${stat.color} mb-1 block`}>{stat.icon}</span>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-on-surface-variant font-label-caps uppercase">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="glass-card rounded-sm p-6 border border-error/30 text-center mb-8">
          <span className="material-symbols-outlined text-error text-3xl mb-2 block">warning</span>
          <p className="text-on-surface-variant">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!error && assignments.length === 0 && (
        <div className="glass-card rounded-sm p-12 text-center border border-dashed border-border-glass">
          <span className="material-symbols-outlined text-on-surface-variant text-5xl mb-4 block">assignment</span>
          <h3 className="text-on-surface font-bold text-lg mb-2">No Assignments Yet</h3>
          <p className="text-on-surface-variant text-sm">Enroll in a course to start receiving assignments from your instructors.</p>
        </div>
      )}

      {/* Assignment Cards */}
      {assignments.length > 0 && (
        <div className="space-y-6">
          {assignments.map((assignment) => {
            const dueStatus = getDueStatus(assignment.dueDate);
            const statusBadge = getStatusBadge(assignment.submission);
            const isSubmitted = !!assignment.submission;
            const isGraded = assignment.submission?.status === 'graded';
            const isUploading = uploading === assignment._id;
            const wasJustUploaded = uploadSuccess === assignment._id;

            return (
              <div
                key={assignment._id}
                className={`glass-card rounded-sm overflow-hidden transition-all ${
                  isGraded ? 'border-neon-cyan/20' : isSubmitted ? 'border-electric-purple/20' : 'border-border-glass'
                }`}
              >
                {/* Card Header */}
                <div className="p-6 pb-4 flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className={`font-label-caps text-[10px] px-2 py-0.5 border rounded-full ${statusBadge.color}`}>
                        {statusBadge.label}
                      </span>
                      <span className={`font-label-caps text-[10px] px-2 py-0.5 border rounded-full ${dueStatus.color}`}>
                        {dueStatus.label}
                      </span>
                    </div>
                    <h3 className="font-bold text-on-surface text-lg mb-1 truncate">{assignment.title}</h3>
                    <p className="text-xs text-on-surface-variant font-label-caps">
                      Module: {assignment.moduleTitle} • Due: {new Date(assignment.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  {isGraded && (
                    <div className="flex flex-col items-center justify-center w-16 h-16 rounded-sm bg-neon-cyan/10 border border-neon-cyan/30 shrink-0">
                      <span className="text-2xl font-bold text-neon-cyan">{assignment.submission?.grade}</span>
                      <span className="text-[9px] font-label-caps text-on-surface-variant">/ 100</span>
                    </div>
                  )}
                </div>

                {/* Instructions */}
                <div className="px-6 pb-4 border-t border-border-glass pt-4">
                  <p className="text-sm font-label-caps text-on-surface-variant mb-1 uppercase tracking-widest">Instructions</p>
                  <p className="text-body-sm text-on-surface leading-relaxed">{assignment.instructions}</p>
                </div>

                {/* Instructor Feedback (if graded) */}
                {isGraded && assignment.submission?.feedback && (
                  <div className="mx-6 mb-4 p-4 bg-neon-cyan/5 border border-neon-cyan/20 rounded-sm">
                    <p className="text-[10px] font-label-caps text-neon-cyan uppercase tracking-widest mb-1">Instructor Feedback</p>
                    <p className="text-sm text-on-surface leading-relaxed">{assignment.submission.feedback}</p>
                  </div>
                )}

                {/* Submission Panel */}
                <div className="px-6 pb-6">
                  {isSubmitted ? (
                    <div className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-sm border border-border-glass">
                      <span className="material-symbols-outlined text-electric-purple">attach_file</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-on-surface font-medium truncate">
                          {assignment.submission?.fileUrl.split('/').pop()}
                        </p>
                        <p className="text-xs text-on-surface-variant">
                          Submitted {new Date(assignment.submission!.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      {!isGraded && (
                        <span className="text-xs text-electric-purple font-label-caps border border-electric-purple/30 px-2 py-0.5 rounded-full">
                          Awaiting Review
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs font-label-caps text-on-surface-variant uppercase tracking-widest">Submit Your Work</p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <label
                          htmlFor={`file-${assignment._id}`}
                          className="flex-1 flex items-center gap-3 p-3 bg-surface-container-lowest border border-dashed border-border-glass rounded-sm cursor-pointer hover:border-neon-cyan/50 transition-all group"
                        >
                          <span className="material-symbols-outlined text-on-surface-variant group-hover:text-neon-cyan transition-colors">upload_file</span>
                          <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors truncate">
                            {fileInputRefs.current[assignment._id]?.files?.[0]?.name || 'Choose file to upload...'}
                          </span>
                          <input
                            id={`file-${assignment._id}`}
                            type="file"
                            className="hidden"
                            ref={(el) => { fileInputRefs.current[assignment._id] = el; }}
                            onChange={() => {
                              // Force re-render to show filename
                              setAssignments((prev) => [...prev]);
                            }}
                          />
                        </label>
                        <button
                          disabled={isUploading}
                          onClick={() => handleSubmit(assignment._id)}
                          className="shrink-0 bg-neon-cyan text-deep-charcoal font-label-caps text-label-caps font-bold px-6 py-3 rounded-sm hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                          {isUploading ? (
                            <>
                              <div className="w-4 h-4 border-2 border-deep-charcoal border-t-transparent rounded-full animate-spin" />
                              Uploading...
                            </>
                          ) : (
                            <>
                              <span className="material-symbols-outlined text-sm">send</span>
                              Submit
                            </>
                          )}
                        </button>
                      </div>
                      {wasJustUploaded && (
                        <p className="text-xs text-neon-cyan flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">check_circle</span>
                          Successfully submitted!
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
