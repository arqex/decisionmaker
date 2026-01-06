import { Slider } from "@/components/ui/slider";
import { useDecision } from "@/context/DecisionContext";

interface MatrixCellProps {
  choiceId: string;
  criterionId: string;
}

export function MatrixCell({ choiceId, criterionId }: MatrixCellProps) {
  const { dispatch, getScore } = useDecision();
  const score = getScore(choiceId, criterionId);

  const handleChange = (value: number[]) => {
    dispatch({
      type: "SET_SCORE",
      payload: { choiceId, criterionId, value: value[0] },
    });
  };

  return (
    <div className="flex flex-col items-center gap-1 min-w-[80px]">
      <span className="text-sm text-muted-foreground">{score}</span>
      <Slider
        value={[score]}
        onValueChange={handleChange}
        min={1}
        max={5}
        step={1}
        className="w-full"
      />
    </div>
  );
}
