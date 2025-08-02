import React, { useState, useEffect, useRef } from 'react';
import { 
  FaStickyNote, 
  FaSave, 
  FaEdit, 
  FaTrash, 
  FaPlus, 
  FaBold, 
  FaItalic, 
  FaUnderline, 
  FaListUl, 
  FaListOl,
  FaTimes
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

interface NotepadProps {
  isOpen: boolean;
  onClose: () => void;
}

const Notepad: React.FC<NotepadProps> = ({ isOpen, onClose }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      loadNotes();
    }
  }, [isOpen]);

  const loadNotes = () => {
    try {
      const savedNotes = localStorage.getItem('notepad_notes');
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
    } catch (error) {
      console.error('Error loading notes:', error);
      toast.error('Failed to load notes');
    }
  };

  const saveNotes = (notesToSave: Note[]) => {
    try {
      localStorage.setItem('notepad_notes', JSON.stringify(notesToSave));
    } catch (error) {
      console.error('Error saving notes:', error);
      toast.error('Failed to save notes');
    }
  };

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
    setCurrentNote(newNote);
    setIsEditing(true);
    saveNotes([newNote, ...notes]);
    toast.success('New note created');
  };

  const selectNote = (note: Note) => {
    setCurrentNote(note);
    setIsEditing(false);
  };

  const updateNote = (updates: Partial<Note>) => {
    if (!currentNote) return;

    const updatedNote = {
      ...currentNote,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    setCurrentNote(updatedNote);
    setNotes(prev => prev.map(note => 
      note.id === currentNote.id ? updatedNote : note
    ));
    saveNotes(notes.map(note => 
      note.id === currentNote.id ? updatedNote : note
    ));
  };

  const deleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
    if (currentNote?.id === noteId) {
      setCurrentNote(null);
      setIsEditing(false);
    }
    saveNotes(notes.filter(note => note.id !== noteId));
    toast.success('Note deleted');
  };

  const formatText = (command: string) => {
    if (!editorRef.current) return;
    document.execCommand(command, false);
    editorRef.current.focus();
  };

  const handleSave = () => {
    if (currentNote) {
      saveNotes(notes);
      toast.success('Notes saved');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-6xl h-[90vh] mx-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <FaStickyNote className="text-primary-600" />
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
              Notepad
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={createNewNote}
              className="flex items-center space-x-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm"
            >
              <FaPlus className="text-sm" />
              <span className="hidden sm:inline">New Note</span>
              <span className="sm:hidden">New</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar - Notes List */}
          <div className="w-64 sm:w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col">
            <div className="flex-1 overflow-y-auto p-3 sm:p-4">
              {notes.length === 0 ? (
                <div className="text-center py-8">
                  <FaStickyNote className="text-gray-400 text-4xl mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    No notes yet. Create your first note!
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      onClick={() => selectNote(note)}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        currentNote?.id === note.id
                          ? 'bg-primary-100 dark:bg-primary-900 border border-primary-300 dark:border-primary-700'
                          : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 dark:text-white truncate text-sm">
                            {note.title}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                            {note.content.replace(/<[^>]*>/g, '')}
                          </p>
                          <span className="text-xs text-gray-400 mt-2 block">
                            {new Date(note.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNote(note.id);
                          }}
                          className="ml-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <FaTrash className="text-xs" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Main Content - Note Editor */}
          <div className="flex-1 flex flex-col">
            {currentNote ? (
              <>
                {/* Note Header */}
                <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      value={currentNote.title}
                      onChange={(e) => updateNote({ title: e.target.value })}
                      className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white bg-transparent border-none outline-none focus:ring-0 w-full"
                      placeholder="Note title..."
                    />
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className={`p-2 rounded-lg transition-colors ${
                          isEditing
                            ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                            : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                        }`}
                        title={isEditing ? 'View Mode' : 'Edit Mode'}
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={handleSave}
                        className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                        title="Save"
                      >
                        <FaSave />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Rich Text Toolbar */}
                {isEditing && (
                  <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                    <div className="flex items-center space-x-1 sm:space-x-2 flex-wrap">
                      <button
                        onClick={() => formatText('bold')}
                        className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Bold"
                      >
                        <FaBold className="text-sm" />
                      </button>
                      <button
                        onClick={() => formatText('italic')}
                        className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Italic"
                      >
                        <FaItalic className="text-sm" />
                      </button>
                      <button
                        onClick={() => formatText('underline')}
                        className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Underline"
                      >
                        <FaUnderline className="text-sm" />
                      </button>
                      <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
                      <button
                        onClick={() => formatText('insertUnorderedList')}
                        className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Bullet List"
                      >
                        <FaListUl className="text-sm" />
                      </button>
                      <button
                        onClick={() => formatText('insertOrderedList')}
                        className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Numbered List"
                      >
                        <FaListOl className="text-sm" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Note Content */}
                <div className="flex-1 p-3 sm:p-4 overflow-y-auto">
                  {isEditing ? (
                    <div
                      ref={editorRef}
                      contentEditable
                      dangerouslySetInnerHTML={{ __html: currentNote.content }}
                      onInput={(e) => updateNote({ content: e.currentTarget.innerHTML })}
                      className="w-full h-full outline-none text-gray-900 dark:text-white bg-transparent resize-none text-sm sm:text-base"
                      style={{ minHeight: '300px' }}
                    />
                  ) : (
                    <div
                      className="w-full h-full text-gray-900 dark:text-white prose dark:prose-invert max-w-none text-sm sm:text-base"
                      dangerouslySetInnerHTML={{ __html: currentNote.content }}
                    />
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <FaStickyNote className="text-gray-400 text-4xl sm:text-6xl mx-auto mb-4" />
                  <h3 className="text-lg sm:text-xl font-medium text-gray-900 dark:text-white mb-2">
                    No note selected
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Select a note from the sidebar or create a new one
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notepad; 