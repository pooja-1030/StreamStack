import { Skeleton } from "@/components/ui/Skeleton";

export default function ContentLoading() {
  return (
    <div>
      <Skeleton className="h-[50vh] w-full rounded-none" />
      <div className="-mt-32 relative z-10 mx-auto max-w-5xl px-4 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:gap-8">
          <Skeleton className="hidden h-[300px] w-[200px] rounded-lg md:block" />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-20 w-full" />
            <div className="flex gap-3">
              <Skeleton className="h-12 w-32 rounded-lg" />
              <Skeleton className="h-12 w-32 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
