import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDecision } from "@/context/DecisionContext";

interface EditItemModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "choice" | "criterion";
  id: string;
  currentName: string;
}

export function EditItemModal({
  open,
  onOpenChange,
  type,
  id,
  currentName,
}: EditItemModalProps) {
  const { dispatch } = useDecision();
  const [name, setName] = useState(currentName);

  useEffect(() => {
    if (open) {
      setName(currentName);
    }
  }, [open, currentName]);

  const handleSave = () => {
    if (name.trim()) {
      if (type === "choice") {
        dispatch({ type: "EDIT_CHOICE", payload: { id, name: name.trim() } });
      } else {
        dispatch({ type: "EDIT_CRITERION", payload: { id, name: name.trim() } });
      }
      onOpenChange(false);
    }
  };

  const handleDelete = () => {
    if (type === "choice") {
      dispatch({ type: "DELETE_CHOICE", payload: id });
    } else {
      dispatch({ type: "DELETE_CRITERION", payload: id });
    }
    onOpenChange(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    }
  };

  const label = type === "choice" ? "Choice" : "Criterion";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit {label}</DialogTitle>
        </DialogHeader>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Enter ${label.toLowerCase()} name`}
          autoFocus
        />
        <DialogFooter className="flex justify-between sm:justify-between">
          <Button variant="destructive" onClick={handleDelete}>
            Delete
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!name.trim()}>
              Save
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
