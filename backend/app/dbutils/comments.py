import uuid
from typing import List, Optional
from sqlmodel import func, select, Session

from app.models import Comment, CommentCreate, CommentUpdate

def create_comment_db(session: Session, user_id: uuid.UUID, comment_in: CommentCreate) -> Comment:
    """
    Create a new Comment record in the database.
    """
    comment = Comment.model_validate(comment_in, update={"created_by_id": user_id})
    session.add(comment)
    session.commit()
    session.refresh(comment)
    return comment

def read_comments_db(
    session: Session,
    skip: int = 0,
    limit: int = 100,
    leaf_id: Optional[uuid.UUID] = None
) -> tuple[List[Comment], int]:
    """
    Retrieve a list of comments (with optional filter by leaf_id)
    and return both the list and the count of total matching records.
    """
    query = select(Comment)
    count_query = select(func.count()).select_from(Comment)

    if leaf_id:
        query = query.where(Comment.leaf_id == leaf_id)
        count_query = count_query.where(Comment.leaf_id == leaf_id)

    total_count = session.exec(count_query).one()
    query = query.offset(skip).limit(limit)

    results = session.exec(query).all()
    return results, total_count

def read_comment_db(session: Session, comment_id: uuid.UUID) -> Optional[Comment]:
    """
    Get a single Comment by ID.
    """
    return session.get(Comment, comment_id)

def update_comment_db(
    session: Session,
    comment: Comment,
    comment_in: CommentUpdate
) -> Comment:
    """
    Update an existing Comment record in the database.
    """
    update_dict = comment_in.model_dump(exclude_unset=True)
    comment.sqlmodel_update(update_dict)
    session.add(comment)
    session.commit()
    session.refresh(comment)
    return comment

def delete_comment_db(session: Session, comment: Comment) -> None:
    """
    Delete a Comment record from the database.
    """
    session.delete(comment)
    session.commit()
