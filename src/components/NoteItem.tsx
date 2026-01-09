import { Button } from "@/components/ui/button";
import { Note } from "@/types/note";

interface Props {
  note: Note;
  onDelete: (id: string) => void;
}

export default function NoteItem({ note, onDelete }: Props) {
  return (
    <div className="border rounded-md p-4 flex justify-between gap-4">
      <div className="space-y-1">
        <h3 className="font-medium">{note.title}</h3>

        {note.description && (
          <p className="text-sm text-muted-foreground">{note.description}</p>
        )}
      </div>

      <Button
        className="cursor-pointer"
        variant="ghost"
        size="sm"
        onClick={() => onDelete(note.id)}
      >
        Delete
      </Button>
    </div>
  );
}
