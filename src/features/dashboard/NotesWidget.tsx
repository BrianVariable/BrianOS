import { useAppStore } from '../../store/useAppStore';

export function NotesWidget() {
  const notes = useAppStore((s) => s.notes);
  const setNotes = useAppStore((s) => s.setNotes);

  return (
    <section className="tile-surface rounded-2xl p-4">
      <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Notes</h2>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Jot something down…"
        rows={5}
        className="w-full resize-none rounded-xl bg-base-900 border border-edge p-3 text-sm text-[#e6ecff] placeholder-[#5c6ea6] focus:outline-none focus:ring-2 focus:ring-accent"
      />
    </section>
  );
}
