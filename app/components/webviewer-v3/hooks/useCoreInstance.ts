"use client";

import { useWebViewerContext } from "../context/WebViewerContext";

export const useCoreInstance = () => {
  const { Core, documentViewer } = useWebViewerContext();

  if (!Core || !documentViewer) {
    throw new Error(
      "WebViewer is not initialized. Make sure to wrap your component with LoadWebviewerCore."
    );
  }

  const data = {
    Core,
    documentViewer,
  };

  return data;
};
