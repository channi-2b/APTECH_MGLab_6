import { useState, useRef } from "react";
import type { FormEvent, ChangeEvent } from "react";
import "./App.css";

interface FeedbackData {
  name: string;
  id: string;
  bookTitle: string;
  author: string;
  reqReason: string;
}

function App() {

  const [name, setName] = useState<string>("");
  const [id, setId] = useState<string>("");
  const [bookTitle, setBookTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [reqReason, setReqReason] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const idRef = useRef<HTMLInputElement>(null);
  const bookTitleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLTextAreaElement>(null);
  const reqReasonRef = useRef<HTMLInputElement>(null);

  const handleControlledSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: FeedbackData = {
      name, id, bookTitle, author, reqReason
    };
    setSubmittedData(data);
    setName("");
    setId("");
    setBookTitle("");
    setAuthor("");
    setReqReason("");
  };

  const handleUncontrolledSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (nameRef.current && idRef.current && bookTitleRef.current && authorRef.current && reqReasonRef.current) {
      const data: FeedbackData = {
        name: nameRef.current.value,
        id: idRef.current.value,
        bookTitle: bookTitleRef.current.value,
        author: authorRef.current.value,
        reqReason: reqReasonRef.current.value
      };
      console.log("Uncontrolled Form Data:", data);
      alert("Check the console for submitted data.");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Book Requesting Form</h1>
      <hr />
      <h6>Controlled Form</h6>

      <form onSubmit={handleControlledSubmit}>
        <div>
          <label>Student Name:</label><br />
          <input
            type="text"
            value={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setName(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label>Student ID:</label><br />
          <input
            type="number"
            value={id}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setId(e.target.value)
            }
          />
        </div>
        <br />
        <div>
          <label>Book Title:</label><br />
          <textarea
            value={bookTitle}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
              setBookTitle(e.target.value)
            }
          />
        </div>
        <br />
        <div>
          <label>Book Author:</label><br />
          <textarea
            value={author}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
              setAuthor(e.target.value)
            }
          />
        </div>
        <br />
        <div>
          <label>Reason for Request:</label><br />
          <textarea
            value={reqReason}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
              setReqReason(e.target.value)
            }
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit Request</button>

      </form>
      {submittedData && (
        <div style={{ marginTop: "20px" }}>
          <h3>Submitted Feedback</h3><p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>ID:</strong> {submittedData.id}</p>
          <p><strong>Book Title:</strong> {submittedData.bookTitle}</p>
          <p><strong>Book Author:</strong> {submittedData.author}</p>
          <p><strong>Reason for Request:</strong> {submittedData.reqReason}</p>
        </div>
      )}
      <hr style={{ margin: "40px 0" }} />
      <h6>Uncontrolled Form</h6>
      <form onSubmit={handleUncontrolledSubmit}>
        <div>
          <label>Name:</label><br />
          <input type="text" ref={nameRef} />
        </div>
        <br />
        <div>
          <label>ID:</label><br />
          <input type="number" ref={idRef} />
        </div>
        <br />
        <div>
          <label>Book Title:</label><br />
          <textarea ref={authorRef} />
        </div>
        <br />
        <div>
          <label>Book Author:</label><br />
          <textarea ref={authorRef} />
        </div>
        <br />
        <div>
          <label>Reason for Request:</label><br />
          <textarea ref={authorRef} />
        </div>
        <button type="submit" className="btn btn-primary">Submit Request</button>
      </form>
    </div>
  );
}
export default App;