import { useState } from "react";

export default function JsonViewer({
  data
}) {

  const [open,setOpen] =
    useState(false);

  const copyJson = ()=>{

    navigator.clipboard
      .writeText(
        JSON.stringify(
          data,
          null,
          2
        )
      );

    alert(
      "JSON copied"
    );
  };

  return (
    <>
      <div className="section-label">
        Raw Response
      </div>

      <div className="json-toggle">

        <button
          className="btn btn-ghost"
          onClick={()=>
            setOpen(!open)
          }
        >
          {"{ }"} Toggle JSON
        </button>

        <button
          className="btn btn-secondary"
          onClick={copyJson}
        >
          Copy JSON
        </button>

      </div>

      {
        open &&
        <div className="json-panel open">

          <pre className="json-code">
            {
              JSON.stringify(
                data,
                null,
                2
              )
            }
          </pre>

        </div>
      }
    </>
  );
}