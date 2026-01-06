import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDecision } from "@/context/DecisionContext";
import { EditTitleModal } from "./EditTitleModal";

export function DecisionTitle() {
  const { state } = useDecision();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex items-center justify-center gap-2">
      <h1 className="text-2xl md:text-3xl font-bold text-center">
        {state.title}
      </h1>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsModalOpen(true)}
        aria-label="Edit title"
      >
        <Pencil className="h-4 w-4" />
      </Button>
      <EditTitleModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
