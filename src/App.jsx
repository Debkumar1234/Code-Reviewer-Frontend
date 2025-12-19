import { useState, useEffect } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import LoaderModal from "./components/LoaderModal";

import axios from "axios";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);

  const [code, setCode] = useState(`function sum(a, b){
    return a+b;
  }`);

  const [review, setReview] = useState(``);

  useEffect(() => {
    prism.highlightAll();
  }, []);

  async function reviewCode() {
    setLoading(true); // 🔥 START loader

    try {
      console.log("Sending code for review");
      const response = await axios.post(
        "https://code-reviewer-backend-uv2g.onrender.com/ai/get-review",
        {
          code,
        }
      );
      setReview(response.data);
    } catch (error) {
      console.error(error);
      setReview("❌ Error while reviewing code. Please try again.");
    } finally {
      setLoading(false); // 🔥 STOP loader (always)
    }
  }

  const handleCodeChange = (code) => {
    setCode(code);

    // auto-resize textarea, left side
    const textarea = document.querySelector(".code-editor textarea");
    if (textarea) {
      textarea.style.height = "auto";

      if (textarea.scrollHeight > window.innerHeight * 0.95) {
        textarea.style.height = `${textarea.scrollHeight}px`;
      } else {
        textarea.style.height = "95vh";
      }
    }
  };

  return (
    <>
      {loading && <LoaderModal message="Analyzing your code..." />}

      <main>
        <div className="left">
          <div className="code">
            <Editor
              className="code-editor"
              value={code}
              onValueChange={handleCodeChange}
              highlight={(code) =>
                prism.highlight(code, prism.languages.javascript, "javascript")
              }
              padding={15}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "none",
                borderRadius: "10px",
                minHeight: "95vh",
                width: "100%",
              }}
            />
            <div className="review" onClick={reviewCode}>
              Review
            </div>
          </div>
        </div>
        <div className="right">
          <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
        </div>
      </main>
    </>
  );
}

export default App;
