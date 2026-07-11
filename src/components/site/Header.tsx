import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Landmark, Menu, X } from "lucide-react";

export function Header() {
  const router = useRouter();
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setUser(s?.user ?? null);
      router.invalidate();
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) { setIsAdmin(false); return; }
    supabase.from("user_roles").select("role").eq("role", "admin").maybeSingle().then(({ data }) => {
      setIsAdmin(!!data);
    });
  }, [user]);

  const signOut = async () => {
    await supabase.auth.signOut();
    router.navigate({ to: "/" });
  };

  const nav = (
    <>
      <Link to="/" className="hover:text-primary transition-colors" activeOptions={{ exact: true }} activeProps={{ className: "text-primary font-semibold" }}>Home</Link>
      <Link to="/about" className="hover:text-primary transition-colors" activeProps={{ className: "text-primary font-semibold" }}>About</Link>
      <Link to="/contact" className="hover:text-primary transition-colors" activeProps={{ className: "text-primary font-semibold" }}>Contact</Link>
      {user && (
        <Link to="/my-applications" className="hover:text-primary transition-colors" activeProps={{ className: "text-primary font-semibold" }}>My Applications</Link>
      )}
      {isAdmin && (
        <Link to="/admin" className="hover:text-primary transition-colors" activeProps={{ className: "text-primary font-semibold" }}>Admin</Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Landmark className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg font-bold text-navy">Raviteja Associates</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Consultancy</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm md:flex">{nav}</nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="text-xs text-muted-foreground max-w-[160px] truncate">{user.email}</span>
              <button onClick={signOut} className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-secondary">Sign out</button>
            </>
          ) : (
            <Link to="/auth" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover transition-colors">Login / Sign up</Link>
          )}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm" onClick={() => setOpen(false)}>{nav}</nav>
          <div className="mt-4">
            {user ? (
              <button onClick={signOut} className="w-full rounded-md border border-border px-3 py-2 text-sm">Sign out</button>
            ) : (
              <Link to="/auth" onClick={() => setOpen(false)} className="block rounded-md bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground">Login / Sign up</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
