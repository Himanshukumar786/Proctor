export interface AnalysisRequest {
  github_url: string;
  github_token: string;
  mongo_uri: string;
  mongo_db: string;
  mongo_collection: string;
  cubeapm_url: string;
  cubeapm_key: string;
}

export interface ErrorEntry {
  id: string;
  timestamp: string;
  level: "ERROR" | "WARN";
  service: string;
  file: string;
  line: number;
  error: string;
  stack_trace: string;
  trace_id: string;
}

export interface DiagnosisResult {
  error_id: string;
  root_cause: string;
  affected_file: string;
  affected_line: number;
  fix_suggestion: {
    before: string;
    after: string;
    explanation: string;
  };
  confidence: number;
}

export interface Analysis {
  id: string;
  repo: string;
  status: "running" | "completed" | "failed";
  created_at: string;
  errors: ErrorEntry[];
  diagnoses: DiagnosisResult[];
}

export interface StreamEvent {
  stage: "fetching_logs" | "retrieving_code" | "diagnosing" | "generating_fix";
  status: "started" | "completed" | "failed";
  data?: Partial<DiagnosisResult>;
  message?: string;
}

export type StageKey = StreamEvent["stage"];
export type StageStatus = StreamEvent["status"];
