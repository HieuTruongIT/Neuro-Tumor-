import React, { useState, useEffect } from "react";
import Layout from "../../layouts/Studio/studio_layout";
import Studio from "../../components/studio";

export default function View() {
  const [showPreview, setShowPreview] = useState(true);
  const [showResult, setShowResult] = useState(true);
  const [selectedStudio, setSelectedStudio] = useState(null);

  useEffect(() => {
    const storedStudio = localStorage.getItem("selectedStudio");
    if (storedStudio) setSelectedStudio(JSON.parse(storedStudio));
  }, []);

  return (
    <Layout selectedStudio={selectedStudio} setShowPreview={setShowPreview} showPreview={showPreview}>
      <Studio setShowPreview={setShowPreview} showPreview={showPreview} setShowResult={setShowResult} showResult={showResult} />
    </Layout>
  );
}
