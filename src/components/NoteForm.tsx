import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Note } from "@/types/note";

interface Props {
  onAddNote: (note: Note) => void;
}

export default function NoteForm({ onAddNote }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [touched, setTouched] = useState(false);

  const isTitleValid = title.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isTitleValid) return;

    onAddNote({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
    });

    setTitle("");
    setDescription("");
    setTouched(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 flex flex-col items-center"
    >
      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={() => setTouched(true)}
      />

      {!isTitleValid && touched && (
        <p className="text-sm text-red-500">Title is required</p>
      )}

      <Textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <Button
        className="cursor-pointer mt-2"
        type="submit"
        disabled={!isTitleValid}
      >
        Add Note
      </Button>
    </form>
  );
}
