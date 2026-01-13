"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";
import type { WebViewerContextValue } from "../types";

const WebViewerContext = createContext<WebViewerContextValue>({
  Core: null,
  documentViewer: null,
});

type WebViewerProviderProps = PropsWithChildren;

export const WebViewerProvider = ({ children }: WebViewerProviderProps) => {
  // Initialize Core and DocumentViewer synchronously
  // window?.Core is guaranteed to exist since we're a child of LoadWebviewerCore
  const [state] = useState(() => {
    const CoreInstance = window?.Core!;

    // Per docs: setWorkerPath must point to the core folder, not the webviewer root
    CoreInstance.setWorkerPath("/lib/webviewer/core/");
    CoreInstance.enableFullPDF();

    const docViewer = new CoreInstance.DocumentViewer();

    return {
      Core: CoreInstance,
      documentViewer: docViewer,
    };
  });

  //   // Cleanup function that always uses latest DEBUG value
  //   const cleanup = useRefSync(() => {
  //     if (state.documentViewer) {
  //       try {
  //         state.documentViewer.closeDocument();
  //       } catch (error) {
  //         // DocumentViewer might not have a document loaded
  //         if (DEBUG) {
  //           console.error(error);
  //         }
  //       }
  //     }
  //   });

  //   // Cleanup on unmount
  //   useEffect(() => {
  //     return cleanup;
  //   }, [cleanup]);

  return (
    <WebViewerContext.Provider value={state}>
      {children}
    </WebViewerContext.Provider>
  );
};

export const useWebViewerContext = () => useContext(WebViewerContext);
