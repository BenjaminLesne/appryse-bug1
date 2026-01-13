"use client";

import { useEffect } from "react";
import { useCoreInstance } from "../hooks/useCoreInstance";
import { useRefSync } from "../hooks/useRefSync";

type DocumentProps = {
  documentPath: string;
};

export const Document = ({ documentPath }: DocumentProps) => {
  const { documentViewer } = useCoreInstance();

  const loadDocument = useRefSync(() => {
    console.log("load document");
    documentViewer.loadDocument(documentPath);
  });

  useEffect(() => {
    // loadDocument();
  }, [loadDocument]);

  return <button onClick={loadDocument}>load document</button>;

  return null;
};
