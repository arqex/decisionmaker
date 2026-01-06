import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDecision } from "@/context/DecisionContext";
import { MatrixCell } from "./MatrixCell";
import { EditItemModal } from "./EditItemModal";

export function ScoreMatrix() {
  const { state, dispatch } = useDecision();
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

  const handleChoiceKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddChoice();
    } else if (e.key === "Escape") {
      setIsAddingChoice(false);
      setNewChoiceName("");
    }
  };

  const handleCriterionKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddCriterion();
    } else if (e.key === "Escape") {
      setIsAddingCriterion(false);
      setNewCriterionName("");
    }
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[150px]">Choice</TableHead>
            {state.criteria.map((criterion) => (
              <TableHead key={criterion.id} className="text-center min-w-[120px]">
                <div className="flex items-center justify-center gap-1">
                  <span>{criterion.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() =>
                      setEditingCriterion({
                        id: criterion.id,
                        name: criterion.name,
                      })
                    }
                  >
                    <Pencil className="h-3 w-3" />
                  </Button>
                </div>
              </TableHead>
            ))}
            <TableHead className="w-[100px]">
              {isAddingCriterion ? (
                <div className="flex gap-1">
                  <Input
                    value={newCriterionName}
                    onChange={(e) => setNewCriterionName(e.target.value)}
                    onKeyDown={handleCriterionKeyDown}
                    onBlur={() => {
                      if (!newCriterionName.trim()) {
                        setIsAddingCriterion(false);
                      }
                    }}
                    placeholder="Name"
                    className="h-7 w-20"
                    autoFocus
                  />
                  <Button size="sm" className="h-7" onClick={handleAddCriterion}>
                    Add
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsAddingCriterion(true)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              )}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {state.choices.map((choice) => (
            <TableRow key={choice.id}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-1">
                  <span>{choice.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() =>
                      setEditingChoice({ id: choice.id, name: choice.name })
                    }
                  >
                    <Pencil className="h-3 w-3" />
                  </Button>
                </div>
              </TableCell>
              {state.criteria.map((criterion) => (
                <TableCell key={criterion.id} className="text-center">
                  <MatrixCell choiceId={choice.id} criterionId={criterion.id} />
                </TableCell>
              ))}
              <TableCell />
            </TableRow>
          ))}
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={state.criteria.length + 2}>
              {isAddingChoice ? (
                <div className="flex gap-2">
                  <Input
                    value={newChoiceName}
                    onChange={(e) => setNewChoiceName(e.target.value)}
                    onKeyDown={handleChoiceKeyDown}
                    onBlur={() => {
                      if (!newChoiceName.trim()) {
                        setIsAddingChoice(false);
                      }
                    }}
                    placeholder="Enter choice name"
                    className="w-48"
                    autoFocus
                  />
                  <Button onClick={handleAddChoice}>Add</Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  onClick={() => setIsAddingChoice(true)}
                  className="flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  Add Choice
                </Button>
              )}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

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
    </>
  );
}
