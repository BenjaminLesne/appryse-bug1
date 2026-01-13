"use client";

import { useState, useEffect, useRef, type PropsWithChildren } from "react";
import Script from "next/script";
import { WORKER_PATH } from "@/app/constants";

type LoadWebviewerCoreProps = PropsWithChildren;

export const LoadWebviewerCore = ({ children }: LoadWebviewerCoreProps) => {
  const pdftronPath = WORKER_PATH;
  const scriptSrc = `${pdftronPath}/core/webviewer-core.min.js`;
  const [ready, setReady] = useState(
    () => typeof window !== "undefined" && !!window?.Core
  );
  const [error, setError] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (window?.Core) {
      setReady(true);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (error) {
    return <div>Failed to load WebViewer Core script</div>;
  }

  return (
    <>
      <Script
        src={scriptSrc}
        strategy="afterInteractive"
        onLoad={() => {
          if (window?.Core) {
            setReady(true);
          } else {
            // Retry once after a short delay in case Core initializes asynchronously
            timeoutRef.current = setTimeout(() => {
              if (window?.Core) {
                setReady(true);
              } else {
                setError(true);
              }
            }, 100);
          }
        }}
        onError={(error) => {
          console.error("Failed to load WebViewer Core script:", error);
          if (!window?.Core) {
            setError(true);
          }
        }}
      />
      {ready ? children : <div>Loading WebViewer...</div>}
    </>
  );
};
