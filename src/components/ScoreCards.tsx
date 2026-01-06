import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useDecision } from "@/context/DecisionContext";
import { EditItemModal } from "./EditItemModal";

export function ScoreCards() {
  const { state, dispatch, getScore } = useDecision();
  const [editingChoice, setEditingChoice] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [editingCriterion, setEditingCriterion] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [newChoiceName, setNewChoiceName] = useState("");
  const [newCriterionName, setNewCriterionName] = useState("");
  const [isAddingChoice, setIsAddingChoice] = useState(false);
  const [isAddingCriterion, setIsAddingCriterion] = useState(false);

  const handleAddChoice = () => {
    if (newChoiceName.trim()) {
      dispatch({ type: "ADD_CHOICE", payload: newChoiceName.trim() });
      setNewChoiceName("");
      setIsAddingChoice(false);
    }
  };

  const handleAddCriterion = () => {
    if (newCriterionName.trim()) {
      dispatch({ type: "ADD_CRITERION", payload: newCriterionName.trim() });
      setNewCriterionName("");
      setIsAddingCriterion(false);
    }
  };

  const handleScoreChange = (
    choiceId: string,
    criterionId: string,
    value: number[]
  ) => {
    dispatch({
      type: "SET_SCORE",
      payload: { choiceId, criterionId, value: value[0] },
    });
  };

  return (
    <div className="space-y-4">
      {/* Criteria header */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium text-muted-foreground">
          Criteria:
        </span>
        {state.criteria.map((criterion) => (
          <Button
            key={criterion.id}
            variant="outline"
            size="sm"
            className="flex items-center gap-1"
            onClick={() =>
              setEditingCriterion({ id: criterion.id, name: criterion.name })
            }
          >
            {criterion.name}
            <Pencil className="h-3 w-3" />
          </Button>
        ))}
        {isAddingCriterion ? (
          <div className="flex gap-1">
            <Input
              value={newCriterionName}
              onChange={(e) => setNewCriterionName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddCriterion();
                if (e.key === "Escape") {
                  setIsAddingCriterion(false);
                  setNewCriterionName("");
                }
              }}
              placeholder="Name"
              className="h-8 w-24"
              autoFocus
            />
            <Button size="sm" onClick={handleAddCriterion}>
              Add
            </Button>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAddingCriterion(true)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Choice cards */}
      {state.choices.map((choice) => (
        <Card key={choice.id}>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-lg">
              <span>{choice.name}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() =>
                  setEditingChoice({ id: choice.id, name: choice.name })
                }
              >
                <Pencil className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {state.criteria.map((criterion) => {
              const score = getScore(choice.id, criterion.id);
              return (
                <div key={criterion.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{criterion.name}</span>
                    <span className="text-muted-foreground">{score}</span>
                  </div>
                  <Slider
                    value={[score]}
                    onValueChange={(value) =>
                      handleScoreChange(choice.id, criterion.id, value)
                    }
                    min={1}
                    max={5}
                    step={1}
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>
      ))}

      {/* Add choice */}
      {isAddingChoice ? (
        <div className="flex gap-2">
          <Input
            value={newChoiceName}
            onChange={(e) => setNewChoiceName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddChoice();
              if (e.key === "Escape") {
                setIsAddingChoice(false);
                setNewChoiceName("");
              }
            }}
            placeholder="Enter choice name"
            autoFocus
          />
          <Button onClick={handleAddChoice}>Add</Button>
        </div>
      ) : (
        <Button
          variant="outline"
          onClick={() => setIsAddingChoice(true)}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Choice
        </Button>
      )}

      {editingChoice && (
        <EditItemModal
          open={true}
          onOpenChange={() => setEditingChoice(null)}
          type="choice"
          id={editingChoice.id}
          currentName={editingChoice.name}
        />
      )}

      {editingCriterion && (
        <EditItemModal
          open={true}
          onOpenChange={() => setEditingCriterion(null)}
          type="criterion"
          id={editingCriterion.id}
          currentName={editingCriterion.name}
        />
      )}
    </div>
  );
}
