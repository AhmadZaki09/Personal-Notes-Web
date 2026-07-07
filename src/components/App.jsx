import React from 'react';
import { getInitialData } from '../utils';
import NoteInput from './NoteInput';
import NotesList from './NotesList';
import NoteSearch from './NoteSearch'; // Impor berkas baru

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // [Basic] Ambil data awal catatan
      notes: getInitialData(),
      // [Skilled] State untuk menampung teks pencarian
      searchKeyword: ''
    };

    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onSearchHandler = this.onSearchHandler.bind(this);
  }

  onAddNoteHandler({ title, body }) {
    // [Basic] Tambah catatan menggunakan spread operator dan timestamp ID
    const newNote = {
      id: +new Date(),
      title,
      body,
      createdAt: new Date().toISOString(),
      archived: false
    };

    this.setState((prevState) => ({
      notes: [...prevState.notes, newNote]
    }));
  }

  onDeleteHandler(id) {
    // [Basic] Menghapus data catatan lewat filter ID
    this.setState((prevState) => ({
      notes: prevState.notes.filter((note) => note.id !== id)
    }));
  }

  onArchiveHandler(id) {
    // [Advanced] Mengubah status arsip data via map ID
    this.setState((prevState) => ({
      notes: prevState.notes.map((note) => 
        note.id === id ? { ...note, archived: !note.archived } : note
      )
    }));
  }

  onSearchHandler(keyword) {
    // [Skilled] Update nilai pencarian global
    this.setState({ searchKeyword: keyword });
  }

  render() {
    const { notes, searchKeyword } = this.state;

    // [Skilled] Filter pencarian kata kunci (Case-insensitive)
    const filteredNotes = notes.filter((note) =>
      note.title.toLowerCase().includes(searchKeyword.toLowerCase())
    );

    // [Advanced] Pemisahan daftar serta pengurutan data dari tanggal terbaru
    const sortedNotes = [...filteredNotes].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    const activeNotes = sortedNotes.filter((note) => !note.archived);
    const archivedNotes = sortedNotes.filter((note) => note.archived);

    return (
      <div className="note-app" data-testid="note-app">
        <div className="note-app__header" data-testid="note-app-header">
          <h1>Notes</h1>
          {/* Sisipkan komponen pencarian di area header */}
          <NoteSearch searchKeyword={searchKeyword} onSearch={this.onSearchHandler} />
        </div>
        <div className="note-app__body" data-testid="note-app-body">
          <NoteInput addNote={this.onAddNoteHandler} />
          
          <section aria-labelledby="active-notes-title" data-testid="active-notes-section">
            <h2 id="active-notes-title">Catatan Aktif</h2>
            <NotesList
              notes={activeNotes}
              onDelete={this.onDeleteHandler}
              onArchive={this.onArchiveHandler}
              searchKeyword={searchKeyword}
              dataTestId="active-notes-list"
            />
          </section>
          
          <section aria-labelledby="archived-notes-title" data-testid="archived-notes-section">
            <h2 id="archived-notes-title">Arsip</h2>
            <NotesList
              notes={archivedNotes}
              onDelete={this.onDeleteHandler}
              onArchive={this.onArchiveHandler}
              searchKeyword={searchKeyword}
              dataTestId="archived-notes-list"
            />
          </section>
        </div>
      </div>
    );
  }
}

export default App;