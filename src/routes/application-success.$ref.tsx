import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/application-success/$ref")({
  head: () => ({ meta: [{ title: "Application submitted | Raviteja Associates" }, { name: "robots", content: "noindex" }] }),
  component: SuccessPage,
});

function SuccessPage() {
  const { ref } = Route.useParams();
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-navy">Thank you! Your application has been submitted.</h1>
        <p className="mt-3 text-muted-foreground">Our loan advisor will review your details and get in touch within 24 business hours. You can quote the reference number below in any correspondence.</p>
        <div className="mt-6 inline-flex items-center gap-3 rounded-lg border border-dashed border-primary/40 bg-primary/5 px-4 py-3">
          <div className="text-left">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Reference number</div>
            <div className="font-display text-lg font-bold text-primary">{ref}</div>
          </div>
          <button onClick={() => { navigator.clipboard.writeText(ref); toast.success("Copied"); }} className="rounded-md p-2 hover:bg-primary/10"><Copy className="h-4 w-4" /></button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium hover:bg-secondary">Back to home</Link>
          <Link to="/my-applications" className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Track application</Link>
        </div>
      </div>
    </div>
  );
}
