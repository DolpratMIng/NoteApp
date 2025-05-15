"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

export default function SaveList() {
  const [savedNotes, setSavedNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const router = useRouter();

  // Load notes from localStorage when the component mounts
  useEffect(() => {
    const notes = JSON.parse(localStorage.getItem("savedNotes") || "[]");
    setSavedNotes(notes);
  }, []);

  const deleteNote = (id: number) => {
    const updatedNotes = savedNotes.filter((note) => note.id !== id);
    localStorage.setItem("savedNotes", JSON.stringify(updatedNotes));
    setSavedNotes(updatedNotes);

    // Clear selected note if it was deleted
    if (selectedNote && selectedNote.id === id) {
      setSelectedNote(null);
    }
  };

  return (
    <div className="w-full min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">Saved Notes</h1>

      <div className="flex gap-6">
        {/* Notes list */}
        <div className="w-1/3">
          {savedNotes.length === 0 ? (
            <div className="text-gray-500 italic">No saved notes yet</div>
          ) : (
            <ul className="space-y-2">
              {savedNotes.map((note) => (
                <li
                  key={note.id}
                  className={`border p-3 rounded cursor-pointer hover:bg-gray-50 ${
                    selectedNote?.id === note.id
                      ? "bg-blue-50 border-blue-300"
                      : "bg-white"
                  }`}
                  onClick={() => setSelectedNote(note)}
                >
                  <div className="flex justify-between items-center">
                    {/* {note.title} */}
                    <strong className="text-bold">{note.title}</strong>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNote(note.id);
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(note.createdAt).toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex gap-2">
            <button
              onClick={() => router.push("/new")}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Create New Note
            </button>
            <button
              onClick={() => router.push("/")}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Back to Menu
            </button>
          </div>
        </div>

        {/* Note viewer */}
        <div className="w-2/3 border rounded p-4 min-h-[400px]">
          {selectedNote ? (
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                {selectedNote.title}
              </h2>
              <p className="whitespace-pre-wrap">{selectedNote.content}</p>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400">
              Select a note to view its contents
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
