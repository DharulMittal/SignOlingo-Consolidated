import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('alphabet')
  
  // Alphabet states
  const [letter, setLetter] = useState('')
  const [alphabetImg, setAlphabetImg] = useState(null)
  const [alphabetLoading, setAlphabetLoading] = useState(false)
  const [alphabetMessage, setAlphabetMessage] = useState('')
  
  // Word states
  const [word, setWord] = useState('')
  const [wordImg, setWordImg] = useState(null)
  const [wordVideo, setWordVideo] = useState(null)
  const [wordFileType, setWordFileType] = useState('')
  const [wordLoading, setWordLoading] = useState(false)
  const [wordMessage, setWordMessage] = useState('')
  
  // Sentence states
  const [sentence, setSentence] = useState('')
  const [sentenceImg, setSentenceImg] = useState(null)
  const [sentenceVideo, setSentenceVideo] = useState(null)
  const [sentenceFileType, setSentenceFileType] = useState('')
  const [sentenceLoading, setSentenceLoading] = useState(false)
  const [sentenceMessage, setSentenceMessage] = useState('')

  // Alphabet handlers
  const handleAlphabetUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Image = reader.result;
      setAlphabetImg(base64Image);
    };
  }

  const handleAlphabetSubmit = async (e) => {
    e.preventDefault();
    
    if (!letter || !alphabetImg) {
      setAlphabetMessage('Please fill in all fields');
      return;
    }

    setAlphabetLoading(true);
    setAlphabetMessage('');

    try {
      const response = await fetch('http://localhost:3000/api/alphabet/set/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          letter: letter,
          image: alphabetImg
        }),
      });

      if (response.ok) {
        setAlphabetMessage('Alphabet uploaded successfully!');
        setLetter('');
        setAlphabetImg(null);
        document.getElementById('alphabetImageInput').value = '';
      } else {
        const errorData = await response.json();
        setAlphabetMessage(`Error: ${errorData.message || 'Failed to upload data'}`);
      }
    } catch (error) {
      setAlphabetMessage(`Error: ${error.message}`);
    } finally {
      setAlphabetLoading(false);
    }
  }

  // Word handlers
  const handleWordUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const fileType = file.type.startsWith('image/') ? 'image' : 'video';
    setWordFileType(fileType);
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Data = reader.result;
      if (fileType === 'image') {
        setWordImg(base64Data);
        setWordVideo(null);
      } else {
        setWordVideo(base64Data);
        setWordImg(null);
      }
    };
  }

  const handleWordSubmit = async (e) => {
    e.preventDefault();
    
    if (!word || (!wordImg && !wordVideo)) {
      setWordMessage('Please fill in all fields');
      return;
    }

    setWordLoading(true);
    setWordMessage('');

    try {
      const payload = {
        word: word,
      };

      if (wordImg) {
        payload.image = wordImg;
      } else if (wordVideo) {
        payload.video = wordVideo;
      }

      const response = await fetch('http://localhost:3000/api/words/set/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setWordMessage('Word uploaded successfully!');
        setWord('');
        setWordImg(null);
        setWordVideo(null);
        setWordFileType('');
        document.getElementById('wordFileInput').value = '';
      } else {
        const errorData = await response.json();
        setWordMessage(`Error: ${errorData.message || 'Failed to upload data'}`);
      }
    } catch (error) {
      setWordMessage(`Error: ${error.message}`);
    } finally {
      setWordLoading(false);
    }
  }

  // Sentence handlers
  const handleSentenceUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const fileType = file.type.startsWith('image/') ? 'image' : 'video';
    setSentenceFileType(fileType);
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Data = reader.result;
      if (fileType === 'image') {
        setSentenceImg(base64Data);
        setSentenceVideo(null);
      } else {
        setSentenceVideo(base64Data);
        setSentenceImg(null);
      }
    };
  }

  const handleSentenceSubmit = async (e) => {
    e.preventDefault();
    
    if (!sentence || (!sentenceImg && !sentenceVideo)) {
      setSentenceMessage('Please fill in all fields');
      return;
    }

    setSentenceLoading(true);
    setSentenceMessage('');

    try {
      const payload = {
        sentence: sentence,
      };

      if (sentenceImg) {
        payload.image = sentenceImg;
      } else if (sentenceVideo) {
        payload.video = sentenceVideo;
      }

      const response = await fetch('http://localhost:3000/api/sentences/set/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSentenceMessage('Sentence uploaded successfully!');
        setSentence('');
        setSentenceImg(null);
        setSentenceVideo(null);
        setSentenceFileType('');
        document.getElementById('sentenceFileInput').value = '';
      } else {
        const errorData = await response.json();
        setSentenceMessage(`Error: ${errorData.message || 'Failed to upload data'}`);
      }
    } catch (error) {
      setSentenceMessage(`Error: ${error.message}`);
    } finally {
      setSentenceLoading(false);
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🤟 SignOLingo</h1>
        <p className="subtitle">Sign Language Data Uploader</p>
      </header>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'alphabet' ? 'active' : ''}`}
          onClick={() => setActiveTab('alphabet')}
        >
          Alphabet
        </button>
        <button 
          className={`tab ${activeTab === 'words' ? 'active' : ''}`}
          onClick={() => setActiveTab('words')}
        >
          Words
        </button>
        <button 
          className={`tab ${activeTab === 'sentences' ? 'active' : ''}`}
          onClick={() => setActiveTab('sentences')}
        >
          Sentences
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'alphabet' && (
          <form onSubmit={handleAlphabetSubmit} className="upload-form">
            <h2>Upload Alphabet Sign</h2>
            
            <div className="form-group">
              <label htmlFor="letterInput">Letter:</label>
              <input
                id="letterInput"
                type="text"
                value={letter}
                onChange={(e) => setLetter(e.target.value.toUpperCase())}
                placeholder="Enter a letter (A-Z)"
                maxLength="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="alphabetImageInput">Image:</label>
              <input
                id="alphabetImageInput"
                type="file"
                accept="image/*"
                onChange={handleAlphabetUpload}
                required
              />
            </div>

            {alphabetImg && (
              <div className="image-preview">
                <h3>Image Preview:</h3>
                <img src={alphabetImg} alt="Selected" className="preview-img" />
              </div>
            )}

            <button type="submit" disabled={alphabetLoading} className="submit-btn">
              {alphabetLoading ? 'Uploading...' : 'Upload Alphabet'}
            </button>

            {alphabetMessage && (
              <div className={`message ${alphabetMessage.includes('Error') ? 'error' : 'success'}`}>
                {alphabetMessage}
              </div>
            )}
          </form>
        )}

        {activeTab === 'words' && (
          <form onSubmit={handleWordSubmit} className="upload-form">
            <h2>Upload Word Sign</h2>
            
            <div className="form-group">
              <label htmlFor="wordInput">Word:</label>
              <input
                id="wordInput"
                type="text"
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="Enter a word"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="wordFileInput">Image or Video:</label>
              <input
                id="wordFileInput"
                type="file"
                accept="image/*,video/*"
                onChange={handleWordUpload}
                required
              />
              <span className="file-hint">📁 You can upload images or videos</span>
            </div>

            {wordImg && (
              <div className="image-preview">
                <h3>Image Preview:</h3>
                <img src={wordImg} alt="Selected" className="preview-img" />
              </div>
            )}

            {wordVideo && (
              <div className="image-preview">
                <h3>Video Preview:</h3>
                <video src={wordVideo} controls className="preview-video" />
              </div>
            )}

            <button type="submit" disabled={wordLoading} className="submit-btn">
              {wordLoading ? 'Uploading...' : 'Upload Word'}
            </button>

            {wordMessage && (
              <div className={`message ${wordMessage.includes('Error') ? 'error' : 'success'}`}>
                {wordMessage}
              </div>
            )}
          </form>
        )}

        {activeTab === 'sentences' && (
          <form onSubmit={handleSentenceSubmit} className="upload-form">
            <h2>Upload Sentence Sign</h2>
            
            <div className="form-group">
              <label htmlFor="sentenceInput">Sentence:</label>
              <textarea
                id="sentenceInput"
                value={sentence}
                onChange={(e) => setSentence(e.target.value)}
                placeholder="Enter a sentence"
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sentenceFileInput">Image or Video:</label>
              <input
                id="sentenceFileInput"
                type="file"
                accept="image/*,video/*"
                onChange={handleSentenceUpload}
                required
              />
              <span className="file-hint">📁 You can upload images or videos</span>
            </div>

            {sentenceImg && (
              <div className="image-preview">
                <h3>Image Preview:</h3>
                <img src={sentenceImg} alt="Selected" className="preview-img" />
              </div>
            )}

            {sentenceVideo && (
              <div className="image-preview">
                <h3>Video Preview:</h3>
                <video src={sentenceVideo} controls className="preview-video" />
              </div>
            )}

            <button type="submit" disabled={sentenceLoading} className="submit-btn">
              {sentenceLoading ? 'Uploading...' : 'Upload Sentence'}
            </button>

            {sentenceMessage && (
              <div className={`message ${sentenceMessage.includes('Error') ? 'error' : 'success'}`}>
                {sentenceMessage}
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  )
}

export default App
