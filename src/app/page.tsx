"use client";

import { useEffect, useState } from "react";
import { Note } from "@/types/note";
import NoteForm from "@/components/NoteForm";
import NoteList from "@/components/NoteList";
import Loader from "@/components/Loader";
import EmptyState from "@/components/EmptyState";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const addNote = (note: Note) => {
    setNotes((prevNotes) => [...prevNotes, note]);
  };

  const deleteNote = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  const renderNotesSection = () => {
    if (isLoading) return <Loader />;
    if (notes.length === 0) return <EmptyState />;

    return <NoteList notes={notes} onDeleteNote={deleteNote} />;
  };

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-10">
      <h1 className="text-xl font-semibold text-center">Notes App</h1>

      <NoteForm onAddNote={addNote} />

      {renderNotesSection()}
    </main>
  );
}
