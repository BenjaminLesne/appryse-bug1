"use client";

import { Document } from "./webviewer-v3/components/Document";
import { LoadWebviewerCore } from "./webviewer-v3/components/LoadWebviewerCore";
import { ViewerCanvas } from "./webviewer-v3/components/ViewerCanvas";
import { WebViewerProvider } from "./webviewer-v3/context/WebViewerContext";

export const WebViewer = () => {
  return (
    <LoadWebviewerCore>
      <WebViewerProvider>
        <div
          style={{ height: "100vh", display: "flex", flexDirection: "column" }}
        >
          <div>Test </div>
          <Document documentPath="/forms/w9.pdf" />
          <ViewerCanvas />
        </div>
      </WebViewerProvider>
    </LoadWebviewerCore>
  );
};
