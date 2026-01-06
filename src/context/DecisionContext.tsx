import { createContext, useContext, useReducer, type ReactNode } from "react";
import type {
  DecisionState,
  DecisionAction,
  CalculatedResult,
} from "@/types";

const initialState: DecisionState = {
  title: "What choice is best?",
  choices: [
    { id: "1", name: "Apples" },
    { id: "2", name: "Oranges" },
  ],
  criteria: [
    { id: "1", name: "Price" },
    { id: "2", name: "Flavor" },
  ],
  scores: [],
  results: null,
};

function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

function calculateResults(state: DecisionState): CalculatedResult[] {
  return state.choices
    .map((choice) => {
      const totalScore = state.criteria.reduce((sum, criterion) => {
        const score = state.scores.find(
          (s) => s.choiceId === choice.id && s.criterionId === criterion.id
        );
        return sum + (score?.value ?? 3); // Default to 3 if no score
      }, 0);
      return {
        choiceId: choice.id,
        choiceName: choice.name,
        totalScore,
      };
    })
    .sort((a, b) => b.totalScore - a.totalScore);
}

function decisionReducer(
  state: DecisionState,
  action: DecisionAction
): DecisionState {
  switch (action.type) {
    case "SET_TITLE":
      return { ...state, title: action.payload, results: null };

    case "ADD_CHOICE":
      return {
        ...state,
        choices: [...state.choices, { id: generateId(), name: action.payload }],
        results: null,
      };

    case "EDIT_CHOICE":
      return {
        ...state,
        choices: state.choices.map((c) =>
          c.id === action.payload.id ? { ...c, name: action.payload.name } : c
        ),
        results: null,
      };

    case "DELETE_CHOICE":
      return {
        ...state,
        choices: state.choices.filter((c) => c.id !== action.payload),
        scores: state.scores.filter((s) => s.choiceId !== action.payload),
        results: null,
      };

    case "ADD_CRITERION":
      return {
        ...state,
        criteria: [
          ...state.criteria,
          { id: generateId(), name: action.payload },
        ],
        results: null,
      };

    case "EDIT_CRITERION":
      return {
        ...state,
        criteria: state.criteria.map((c) =>
          c.id === action.payload.id ? { ...c, name: action.payload.name } : c
        ),
        results: null,
      };

    case "DELETE_CRITERION":
      return {
        ...state,
        criteria: state.criteria.filter((c) => c.id !== action.payload),
        scores: state.scores.filter((s) => s.criterionId !== action.payload),
        results: null,
      };

    case "SET_SCORE": {
      const existingIndex = state.scores.findIndex(
        (s) =>
          s.choiceId === action.payload.choiceId &&
          s.criterionId === action.payload.criterionId
      );
      const newScores =
        existingIndex >= 0
          ? state.scores.map((s, i) => (i === existingIndex ? action.payload : s))
          : [...state.scores, action.payload];
      return { ...state, scores: newScores, results: null };
    }

    case "CALCULATE_RESULTS":
      return { ...state, results: calculateResults(state) };

    case "CLEAR_RESULTS":
      return { ...state, results: null };

    default:
      return state;
  }
}

interface DecisionContextValue {
  state: DecisionState;
  dispatch: React.Dispatch<DecisionAction>;
  getScore: (choiceId: string, criterionId: string) => number;
}

const DecisionContext = createContext<DecisionContextValue | null>(null);

export function DecisionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(decisionReducer, initialState);

  const getScore = (choiceId: string, criterionId: string): number => {
    const score = state.scores.find(
      (s) => s.choiceId === choiceId && s.criterionId === criterionId
    );
    return score?.value ?? 3;
  };

  return (
    <DecisionContext.Provider value={{ state, dispatch, getScore }}>
      {children}
    </DecisionContext.Provider>
  );
}

export function useDecision() {
  const context = useContext(DecisionContext);
  if (!context) {
    throw new Error("useDecision must be used within a DecisionProvider");
  }
  return context;
}
