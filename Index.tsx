import { Briefcase, Puzzle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ResumeUpload } from "@/components/ResumeUpload";
import { JobLinksInput } from "@/components/JobLinksInput";
import { JobCard } from "@/components/JobCard";
import { StatsBar } from "@/components/StatsBar";
import { useJobStore } from "@/hooks/useJobStore";

const Index = () => {
  const { jobs, resume, setResume, addJobs, updateJobStatus, updateJob, removeJob } = useJobStore();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="mx-auto max-w-5xl px-4 py-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">JobApply</h1>
            <p className="text-xs text-muted-foreground">Track and manage your job applications</p>
          </div>
          <Link to="/extension" className="ml-auto">
            <Button variant="outline" size="sm" className="gap-2">
              <Puzzle className="h-4 w-4" />
              Get Extension
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 space-y-6">
        {/* Top Section: Resume + Add Links */}
        <div className="grid gap-4 md:grid-cols-2">
          <ResumeUpload resume={resume} onUpload={setResume} onRemove={() => setResume(null)} />
          <JobLinksInput onAddJobs={addJobs} />
        </div>

        {/* Stats */}
        {jobs.length > 0 && <StatsBar jobs={jobs} />}

        {/* Job List */}
        {jobs.length > 0 ? (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Your Applications ({jobs.length})
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onUpdateStatus={updateJobStatus}
                  onUpdate={updateJob}
                  onRemove={removeJob}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Briefcase className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-medium text-muted-foreground">No jobs added yet</h3>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Upload your resume and paste job links to get started
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
