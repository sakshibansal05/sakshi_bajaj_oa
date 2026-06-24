import { useState } from "react";

import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import StatusBar from "./components/StatusBar";
import SummaryStrip from "./components/SummaryStrip";
import HierarchyCard from "./components/HierarchyCard";
import TagsSection from "./components/TagsSection";
import JsonViewer from "./components/JsonViewer";

import api from "./api";

export default function App() {
  const [response, setResponse] =
    useState(null);

  const [status, setStatus] =
    useState({
      type: "",
      text: ""
    });

  const [loading, setLoading] =
    useState(false);

  const submitData = async (data) => {
    try {
      setLoading(true);

      setStatus({
        type: "loading",
        text: "Processing..."
      });

      const start = performance.now();

      const res =
        await api.post("/bfhl", {
          data
        });

      const end = performance.now();

      setResponse(res.data);

      setStatus({
        type: "success",
        text: `Completed in ${Math.round(
          end - start
        )} ms`
      });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.response?.data?.error ||
          err.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <InputPanel
        loading={loading}
        onSubmit={submitData}
      />

      <StatusBar status={status} />

      {response && (
        <>
          <SummaryStrip
            summary={response.summary}
            count={
              response.hierarchies.length
            }
            user={response}
          />

          <div className="section-label">
            Hierarchies
          </div>

          <div className="hierarchies-grid">
            {response.hierarchies.map(
              (item, index) => (
                <HierarchyCard
                  key={index}
                  hierarchy={item}
                />
              )
            )}
          </div>

          <TagsSection
            title="Invalid Entries"
            items={
              response.invalid_entries
            }
            type="invalid"
          />

          <TagsSection
            title="Duplicate Edges"
            items={
              response.duplicate_edges
            }
            type="duplicate"
          />

          <JsonViewer
            data={response}
          />
        </>
      )}
    </div>
  );
}