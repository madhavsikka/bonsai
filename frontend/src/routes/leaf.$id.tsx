import { BlockEditor } from "@/components/editor";
import { useGetLeaf } from "@/hooks/leaf/useGetLeaf";
import { useUpdateLeaf } from "@/hooks/leaf/useUpdateLeaf";
import { Editor } from "@tiptap/core";
import { useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/leaf/$id")({
  component: LeafPage,
});

function LeafPage() {
  const { id } = Route.useParams();
  const { data: leaf, isPending } = useGetLeaf(id ?? "");
  const { updateLeaf } = useUpdateLeaf();

  const editorUpdateHandler = useCallback(
    (editor: Editor) => {
      updateLeaf({ id: id ?? "", data: { content: editor.getHTML() } });
    },
    [id, updateLeaf]
  );

  return (
    <>
      {!isPending && leaf ? (
        <BlockEditor
          initialContent={`${leaf.content}`}
          onEditorUpdate={editorUpdateHandler}
        />
      ) : null}
    </>
  );
}
