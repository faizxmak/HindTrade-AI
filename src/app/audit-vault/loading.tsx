export default function DashboardLoading() {
  return (
    <div className="min-h-screen w-full bg-black flex flex-col p-6 space-y-8">
      {/* Top Navigation Skeleton */}
      <div className="flex justify-between items-center w-full h-16 border-b border-white/5 pb-4">
        <div className="h-6 w-32 bg-white/5 animate-pulse rounded-sm" />
        <div className="flex gap-4">
          <div className="h-8 w-8 bg-white/5 animate-pulse rounded-full" />
          <div className="h-8 w-24 bg-white/5 animate-pulse rounded-sm" />
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="flex flex-1 gap-6">
        {/* Sidebar */}
        <div className="w-64 hidden md:flex flex-col gap-4">
          <div className="h-10 w-full bg-white/5 animate-pulse rounded-sm" />
          <div className="h-10 w-full bg-white/5 animate-pulse rounded-sm" />
          <div className="h-10 w-full bg-white/5 animate-pulse rounded-sm" />
          <div className="h-10 w-full bg-white/5 animate-pulse rounded-sm" />
        </div>

        {/* Dashboard Grid */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-32 w-full bg-white/[0.03] animate-pulse rounded-sm border border-white/5" />
            <div className="h-32 w-full bg-white/[0.03] animate-pulse rounded-sm border border-white/5" />
            <div className="h-32 w-full bg-white/[0.03] animate-pulse rounded-sm border border-white/5" />
          </div>

          {/* Main Chart / Data Area */}
          <div className="flex-1 min-h-[400px] w-full bg-white/[0.02] animate-pulse rounded-sm border border-white/5" />
        </div>
      </div>
    </div>
  );
}
