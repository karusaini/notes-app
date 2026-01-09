import { Note } from "@/types/note";
import NoteItem from "./NoteItem";

interface Props {
  notes: Note[];
  onDeleteNote: (id: string) => void;
}

export default function NoteList({ notes, onDeleteNote }: Props) {
  return (
    <div className="space-y-3">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={onDeleteNote} />
      ))}
    </div>
  );
}
