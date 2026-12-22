import { Spinner } from "@/components/feedback/Spinner";

export default function Loading() {
  return (
    <div className="flex justify-center gap-3 p-12" role="status">
      <Spinner />
      Loading page
    </div>
  );
}
