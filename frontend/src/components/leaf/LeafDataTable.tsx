import { UIButton } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { MoreHorizontal } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { CreateLeafDialog } from "./CreateLeafDialog";
import { LeafAvatar } from "../avatar/LeafAvatar";
import { useNavigate } from "@tanstack/react-router";
import { useDeleteLeaf } from "@/hooks/leaf/useDeleteLeaf";
import { LeafPublic } from "@/client";

const dateOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
} as const;

export const formatTimestamp = (timestamp: string) => {
  const date = new Date(timestamp);
  const formattedDate = date.toLocaleString("en-US", dateOptions);
  const formattedDateWithSuffix = formattedDate.replace(
    /(\d+)(st|nd|rd|th)/,
    "$1<sup>$2</sup>"
  );

  return formattedDateWithSuffix;
};

export const LeafDataTable = ({ leafs }: { leafs: LeafPublic[] }) => {
  const navigate = useNavigate();

  const { deleteLeaf } = useDeleteLeaf();

  return (
    <Card className="w-full overflow-y-auto flex flex-col">
      <CardHeader>
        <CardTitle className="text-2xl flex justify-between items-center">
          <span>Leaves </span>
          <CreateLeafDialog />
        </CardTitle>
        <CardDescription>
          Nurture your ideas like leaves on a bonsai tree.
        </CardDescription>
      </CardHeader>
      {!leafs?.length && (
        <CardContent className="flex-1">
          <div className="flex flex-col items-center justify-center gap-1 text-center w-full h-full">
            <h3 className="text-2xl font-bold tracking-tight">
              You have no leaves!
            </h3>
            <p className="text-sm text-foreground">
              Start writing your first leaf by clicking the button above.
            </p>
          </div>
        </CardContent>
      )}
      {leafs && leafs.length > 0 && (
        <>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-[100px] sm:table-cell">
                    <span className="sr-only">Image</span>
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Modified At</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leafs.map((leaf) => (
                  <TableRow key={leaf.id}>
                    <TableCell
                      className="hidden sm:table-cell cursor-pointer"
                      onClick={() =>
                        navigate({
                          to: "/leaf/$id",
                          params: { id: leaf.id },
                        })
                      }
                    >
                      <LeafAvatar />
                    </TableCell>
                    <TableCell
                      className="font-medium hover:underline cursor-pointer"
                      onClick={() =>
                        navigate({
                          to: "/leaf/$id",
                          params: { id: leaf.id },
                        })
                      }
                    >
                      {leaf.title}
                    </TableCell>
                    <TableCell>
                      {formatTimestamp(leaf.created_date ?? "")}
                    </TableCell>
                    <TableCell>
                      {formatTimestamp(leaf.modified_date ?? "")}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <UIButton
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </UIButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => deleteLeaf(leaf.id)}
                            className="cursor-pointer"
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <div className="text-xs text-muted-foreground">
              Showing <strong>{(leafs ?? []).length}</strong>{" "}
              {leafs?.length === 1 ? "leaf" : "leaves"}
            </div>
          </CardFooter>
        </>
      )}
    </Card>
  );
};
