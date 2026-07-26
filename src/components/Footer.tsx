export function Footer() {
  return (
    <footer className="border-t border-[var(--gray)]">
      <div className="py-6 text-center dk-safe-x-padding">
        <p className="text-base font-medium text-accent md:text-lg">
          © {new Date().getFullYear()} Vrund Upadhyay. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
