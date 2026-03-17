import { Analysis, AnalysisRequest, StreamEvent } from "@/lib/types";

const API_BASE = "http://localhost:8000";

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function startAnalysis(payload: AnalysisRequest): Promise<{ analysis_id: string }> {
  const response = await fetch(`${API_BASE}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return parseResponse<{ analysis_id: string }>(response);
}

export async function getAnalysis(id: string): Promise<Analysis> {
  const response = await fetch(`${API_BASE}/api/analysis/${id}`, {
    cache: "no-store",
  });

  return parseResponse<Analysis>(response);
}

export async function listAnalyses(): Promise<Analysis[]> {
  const response = await fetch(`${API_BASE}/api/analyses`, {
    cache: "no-store",
  });

  return parseResponse<Analysis[]>(response);
}

export function streamAnalysis(
  id: string,
  handlers: {
    onEvent: (event: StreamEvent) => void;
    onError?: (message: string) => void;
    onOpen?: () => void;
    onComplete?: () => void;
  },
): () => void {
  const source = new EventSource(`${API_BASE}/api/analysis/${id}/stream`);

  source.onopen = () => {
    handlers.onOpen?.();
  };

  source.onmessage = (message) => {
    try {
      const parsed = JSON.parse(message.data) as StreamEvent;
      handlers.onEvent(parsed);

      if (
        parsed.status === "failed" ||
        (parsed.stage === "generating_fix" && parsed.status === "completed")
      ) {
        handlers.onComplete?.();
      }
    } catch {
      handlers.onError?.("Malformed stream event");
    }
  };

  source.onerror = () => {
    handlers.onError?.("Stream disconnected");
    source.close();
  };

  return () => source.close();
}
