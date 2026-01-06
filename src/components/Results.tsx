import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useDecision } from "@/context/DecisionContext";

export function Results() {
  const { state, dispatch } = useDecision();

  const handleCalculate = () => {
    dispatch({ type: "CALCULATE_RESULTS" });
  };

  const canCalculate = state.choices.length > 0 && state.criteria.length > 0;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Results</h2>

      {state.results === null ? (
        <Button
          onClick={handleCalculate}
          disabled={!canCalculate}
          className="w-full md:w-auto"
        >
          Calculate Results
        </Button>
      ) : (
        <div className="space-y-3">
          {state.results.map((result, index) => (
            <Card
              key={result.choiceId}
              className={index === 0 ? "border-primary border-2" : ""}
            >
              <CardHeader className="py-3">
                <CardTitle className="flex items-center justify-between text-base">
                  <span className="flex items-center gap-2">
                    <span className="text-muted-foreground">#{index + 1}</span>
                    <span>{result.choiceName}</span>
                    {index === 0 && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                        Best Choice
                      </span>
                    )}
                  </span>
                  <span className="font-bold">{result.totalScore} pts</span>
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
