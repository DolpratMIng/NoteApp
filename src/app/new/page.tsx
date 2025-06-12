"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const [noteName, setNoteName] = useState("Untitled Note");
  const [noteContent, setNoteContent] = useState("");
  const router = useRouter(); // allow programmatic navigation between pages.

  // function to save the note
  const handleSaveNote = () => {
    // check if title and content are empty
    if (noteName.trim() === "" && noteContent.trim() === "") return;

    // Create a new note object
    // Use a timestamp as a simple unique ID
    const newNote = {
      id: Date.now(), // Use timestamp as a simple unique ID
      title: noteName.trim() || "Untitled Note",
      content: noteContent.trim(),
      createdAt: new Date().toISOString(),
    };

    // Get existing notes from localStorage
    const existingNotes = JSON.parse(
      localStorage.getItem("savedNotes") || "[]"
    );

    // Add new note to the beginning of the array
    const updatedNotes = [newNote, ...existingNotes];

    // Save back to localStorage
    localStorage.setItem("savedNotes", JSON.stringify(updatedNotes));

    // Clear form
    setNoteName("Untitled Note");
    setNoteContent("");

    // Show confirmation
    alert("Note saved successfully!");

    // Optionally redirect to the save list page
    // router.push("/saveList");
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center mt-10">
      <div className="w-[80%] border-2 border-gray-500 mb-10">
        {/* Note title input */}
        <div className="border-b-2 border-gray-500 text-center h-10 flex items-center justify-center">
          <input
            className="w-full text-center outline-none"
            value={noteName}
            onChange={(e) => setNoteName(e.target.value)}
          />
        </div>

        {/* Note content area */}
        <div className="p-4">
          <textarea
            className="w-full h-[30vh] outline-none resize-none"
            placeholder="Write your note here..."
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
          />
        </div>

        {/* Save button */}
        <div className="p-4 flex justify-between">
          <button
            onClick={() => router.push("/")}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back to Menu
          </button>
          <button
            onClick={handleSaveNote}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Save Note
          </button>
        </div>
      </div>

      {/* Link to view saved notes */}
      <div className="mt-4">
        <button
          onClick={() => router.push("/saveList")}
          className="text-blue-500 hover:underline"
        >
          View Saved Notes
        </button>
      </div>
    </div>
  );
}
