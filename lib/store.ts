import { create } from "zustand";

import { Analysis, DiagnosisResult, ErrorEntry, StageKey, StageStatus, StreamEvent } from "@/lib/types";

interface StreamState {
  stages: Record<StageKey, StageStatus>;
  rootCause: string;
  diagnosisByErrorId: Record<string, DiagnosisResult>;
  activeErrorId?: string;
}

interface AnalysisState {
  analyses: Record<string, Analysis>;
  streamState: Record<string, StreamState>;
  setAnalysis: (analysis: Analysis) => void;
  setAnalyses: (analyses: Analysis[]) => void;
  applyStreamEvent: (analysisId: string, event: StreamEvent) => void;
  setActiveError: (analysisId: string, errorId: string) => void;
  getActiveError: (analysisId: string) => ErrorEntry | undefined;
}

const defaultStages: Record<StageKey, StageStatus> = {
  fetching_logs: "started",
  retrieving_code: "started",
  diagnosing: "started",
  generating_fix: "started",
};

function ensureStreamState(existing?: StreamState): StreamState {
  return (
    existing ?? {
      stages: { ...defaultStages },
      rootCause: "",
      diagnosisByErrorId: {},
      activeErrorId: undefined,
    }
  );
}

export const useAnalysisStore = create<AnalysisState>((set, get) => ({
  analyses: {},
  streamState: {},
  setAnalysis: (analysis) =>
    set((state) => {
      const nextStream = ensureStreamState(state.streamState[analysis.id]);
      const firstErrorId = analysis.errors[0]?.id;

      if (!nextStream.activeErrorId && firstErrorId) {
        nextStream.activeErrorId = firstErrorId;
      }

      return {
        analyses: { ...state.analyses, [analysis.id]: analysis },
        streamState: { ...state.streamState, [analysis.id]: nextStream },
      };
    }),
  setAnalyses: (analyses) =>
    set((state) => {
      const mapped = Object.fromEntries(analyses.map((analysis) => [analysis.id, analysis]));
      return { analyses: { ...state.analyses, ...mapped } };
    }),
  applyStreamEvent: (analysisId, event) =>
    set((state) => {
      const current = ensureStreamState(state.streamState[analysisId]);
      const stages = { ...current.stages, [event.stage]: event.status };
      const diagnosisByErrorId = { ...current.diagnosisByErrorId };
      let rootCause = current.rootCause;

      if (event.data?.error_id) {
        const prev = diagnosisByErrorId[event.data.error_id] ?? {
          error_id: event.data.error_id,
          root_cause: "",
          affected_file: "",
          affected_line: 0,
          fix_suggestion: {
            before: "",
            after: "",
            explanation: "",
          },
          confidence: 0,
        };

        diagnosisByErrorId[event.data.error_id] = {
          ...prev,
          ...event.data,
          fix_suggestion: {
            ...prev.fix_suggestion,
            ...event.data.fix_suggestion,
          },
        };

        if (event.data.root_cause) {
          rootCause += event.data.root_cause;
        }
      }

      return {
        streamState: {
          ...state.streamState,
          [analysisId]: {
            ...current,
            stages,
            rootCause,
            diagnosisByErrorId,
          },
        },
      };
    }),
  setActiveError: (analysisId, errorId) =>
    set((state) => ({
      streamState: {
        ...state.streamState,
        [analysisId]: {
          ...ensureStreamState(state.streamState[analysisId]),
          activeErrorId: errorId,
        },
      },
    })),
  getActiveError: (analysisId) => {
    const state = get();
    const analysis = state.analyses[analysisId];
    const activeErrorId = state.streamState[analysisId]?.activeErrorId;
    return analysis?.errors.find((error) => error.id === activeErrorId);
  },
}));
