export interface Criterion {
  id: string;
  name: string;
}

export interface Choice {
  id: string;
  name: string;
}

export interface Score {
  choiceId: string;
  criterionId: string;
  value: number; // 1-5
}

export interface CalculatedResult {
  choiceId: string;
  choiceName: string;
  totalScore: number;
}

export interface DecisionState {
  title: string;
  choices: Choice[];
  criteria: Criterion[];
  scores: Score[];
  results: CalculatedResult[] | null;
}

export type DecisionAction =
  | { type: "SET_TITLE"; payload: string }
  | { type: "ADD_CHOICE"; payload: string }
  | { type: "EDIT_CHOICE"; payload: { id: string; name: string } }
  | { type: "DELETE_CHOICE"; payload: string }
  | { type: "ADD_CRITERION"; payload: string }
  | { type: "EDIT_CRITERION"; payload: { id: string; name: string } }
  | { type: "DELETE_CRITERION"; payload: string }
  | { type: "SET_SCORE"; payload: Score }
  | { type: "CALCULATE_RESULTS" }
  | { type: "CLEAR_RESULTS" };
