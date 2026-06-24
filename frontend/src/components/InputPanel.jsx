import { useState } from "react";

import parseInput from "../utils/parseInput";
import { EXAMPLES } from "../utils/examples";

export default function InputPanel({
  loading,
  onSubmit
}) {

  const [input,setInput] =
    useState("");

  const [apiUrl,setApiUrl] =
    useState(
      import.meta.env.VITE_API_URL
    );

  const count =
    parseInput(input).length;

  return (
    <>
      <div
        className="controls"
        style={{marginBottom:"16px"}}
      >

        <div className="api-config">

          <span className="api-config-label">
            API BASE URL
          </span>

          <input
            value={apiUrl}
            onChange={(e)=>
              setApiUrl(e.target.value)
            }
          />

        </div>

      </div>

      <div style={{marginBottom:"10px"}}>

        <div className="examples-label">
          Quick Examples
        </div>

        <div className="examples">

          {
            Object.entries(EXAMPLES)
              .map(([key,value])=>(
                <span
                  key={key}
                  className="example-pill"
                  onClick={()=>
                    setInput(value)
                  }
                >
                  {key}
                </span>
              ))
          }

        </div>

      </div>

      <div className="input-panel">

        <div className="panel-header">

          <div className="dot dot-r"></div>
          <div className="dot dot-y"></div>
          <div className="dot dot-g"></div>

          <span className="panel-title">
            request body — data[]
          </span>

        </div>

        <textarea
          value={input}
          onChange={(e)=>
            setInput(e.target.value)
          }
          spellCheck="false"
          placeholder={`A->B
A->C
B->D
hello`}
        />

        <div className="input-footer">

          <span className="char-count">
            {count} entries
          </span>

          <span className="api-url-display">
            POST
            <span>
              {" "}
              localhost:3000
            </span>
            /bfhl
          </span>

        </div>

      </div>

      <div className="controls">

        <button
          className="btn btn-primary"
          disabled={loading}
          onClick={()=>
            onSubmit(
              parseInput(input)
            )
          }
        >
          ▶ Run
        </button>

        <button
          className="btn btn-secondary"
          onClick={()=>
            setInput("")
          }
        >
          Clear
        </button>

      </div>
    </>
  );
}