import { EditorButton } from "@/components/ui/EditorButton";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import { useNavigate } from "@tanstack/react-router";

export type EditorTopbarProps = {};

export const EditorTopbar = ({}: EditorTopbarProps) => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-row items-center justify-between py-2 px-6">
      <EditorButton
        variant="secondary"
        className="m-0 p-2"
        onClick={() => navigate({ to: ".." })}
      >
        <ArrowLeftIcon />
      </EditorButton>
    </div>
  );
};
