import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
      errorMessage: '' // [Advanced] Tampung pesan validasi eror isi catatan
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const text = event.target.value;
    // [Skilled] Batasi maksimal input judul hanya 50 karakter
    if (text.length <= 50) {
      this.setState({ title: text });
    }
  }

  onBodyChangeEventHandler(event) {
    const text = event.target.value;
    // Update state body dengan teks baru yang diketik pengguna
    this.setState({
      body: text,
      // Otomatis hapus pesan error jika panjang teks sudah 10 karakter atau lebih
      errorMessage: text.length >= 10 ? '' : this.state.errorMessage
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    const { title, body } = this.state;

    // [Advanced] Validasi panjang karakter minimum teks konten catatan
    if (body.length < 10) {
      this.setState({ errorMessage: 'Isi catatan minimal harus 10 karakter' });
      return;
    }

    this.props.addNote({ title, body });
    this.setState({ title: '', body: '', errorMessage: '' });
  }

  render() {
    // [Skilled] Sisa batasan hitungan karakter judul teks
    const remainingChars = 50 - this.state.title.length;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* [Advanced] Tampilkan indikasi kesalahan validasi teks jika di bawah 10 karakter */}
        {this.state.errorMessage && (
          <p className="note-input__feedback--error">
            {this.state.errorMessage}
          </p>
        )}

        <form onSubmit={this.onSubmitEventHandler} data-testid="note-input-form">
          <p className="note-input__title__char-limit" data-testid="note-input-title-remaining">
            Sisa karakter: {remainingChars}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;