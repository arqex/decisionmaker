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

interface EditTitleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditTitleModal({ open, onOpenChange }: EditTitleModalProps) {
  const { state, dispatch } = useDecision();
  const [title, setTitle] = useState(state.title);

  useEffect(() => {
    if (open) {
      setTitle(state.title);
    }
  }, [open, state.title]);

  const handleSave = () => {
    if (title.trim()) {
      dispatch({ type: "SET_TITLE", payload: title.trim() });
      onOpenChange(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Decision Title</DialogTitle>
        </DialogHeader>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter decision title"
          autoFocus
        />
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!title.trim()}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
