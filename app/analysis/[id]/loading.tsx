import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] p-6">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-5">
        <Skeleton className="h-[70vh] rounded-xl lg:col-span-2" />
        <Skeleton className="h-[70vh] rounded-xl lg:col-span-3" />
      </div>
    </main>
  );
}
