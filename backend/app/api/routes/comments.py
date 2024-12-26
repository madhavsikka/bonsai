import uuid
from typing import Any, Optional, List
from fastapi import APIRouter, HTTPException
from sqlmodel import func, select, Session

from app.api.deps import CurrentUser, SessionDep
from app.models import Comment, CommentCreate, CommentPublic, CommentsPublic, CommentUpdate, Message

from app.dbutils.comments import (
    create_comment_db,
    read_comments_db,
    read_comment_db,
    update_comment_db,
    delete_comment_db,
)


router = APIRouter(prefix="/comments", tags=["comments"])

@router.get("/", response_model=CommentsPublic)
def read_comments(
    session: SessionDep,
    current_user: CurrentUser,
    skip: int = 0,
    limit: int = 100,
    leaf_id: uuid.UUID | None = None,
) -> Any:
    """
    Retrieve comments (with optional filtering by leaf_id).
    """
    comments, count = read_comments_db(session, skip, limit, leaf_id)
    return CommentsPublic(data=comments, count=count)

@router.get("/{id}", response_model=CommentPublic)
def read_comment(session: SessionDep, current_user: CurrentUser, id: uuid.UUID) -> Any:
    """
    Get comment by ID.
    """
    comment = read_comment_db(session, id)
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    if not current_user.is_superuser and (comment.created_by_id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")
    return comment

@router.post("/", response_model=CommentPublic)
def create_comment(
    *,
    session: SessionDep,
    current_user: CurrentUser,
    comment_in: CommentCreate
) -> Any:
    """
    Create new comment.
    """
    comment = create_comment_db(session, current_user.id, comment_in)
    return comment

@router.put("/{id}", response_model=CommentPublic)
def update_comment(
    *,
    session: SessionDep,
    current_user: CurrentUser,
    id: uuid.UUID,
    comment_in: CommentUpdate,
) -> Any:
    """
    Update a comment.
    """
    comment = read_comment_db(session, id)
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    if not current_user.is_superuser and (comment.created_by_id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")

    updated_comment = update_comment_db(session, comment, comment_in)
    return updated_comment

@router.delete("/{id}")
def delete_comment(
    session: SessionDep,
    current_user: CurrentUser,
    id: uuid.UUID
) -> Message:
    """
    Delete a comment.
    """
    comment = read_comment_db(session, id)
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    if not current_user.is_superuser and (comment.created_by_id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")

    delete_comment_db(session, comment)
    return Message(message="Comment deleted successfully")
