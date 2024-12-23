import uuid
from typing import Any

from fastapi import APIRouter, HTTPException
from sqlmodel import func, select

from app.api.deps import CurrentUser, SessionDep
from app.models import Leaf, LeafCreate, LeafPublic, LeavesPublic, LeafUpdate, Message

router = APIRouter(prefix="/leaves", tags=["leaves"])


@router.get("/", response_model=LeavesPublic)
def read_leaves(
    session: SessionDep, current_user: CurrentUser, skip: int = 0, limit: int = 100
) -> Any:
    """
    Retrieve leaves.
    """
    if current_user.is_superuser:
        count_statement = select(func.count()).select_from(Leaf)
        count = session.exec(count_statement).one()
        statement = select(Leaf).offset(skip).limit(limit)
        leaves = session.exec(statement).all()
    else:
        count_statement = (
            select(func.count())
            .select_from(Leaf)
            .where(Leaf.created_by_id == current_user.id)
        )
        count = session.exec(count_statement).one()
        statement = (
            select(Leaf)
            .where(Leaf.created_by_id == current_user.id)
            .offset(skip)
            .limit(limit)
        )
        leaves = session.exec(statement).all()

    return LeavesPublic(data=leaves, count=count)


@router.get("/{id}", response_model=LeafPublic)
def read_leaf(session: SessionDep, current_user: CurrentUser, id: uuid.UUID) -> Any:
    """
    Get leaf by ID.
    """
    leaf = session.get(Leaf, id)
    if not leaf:
        raise HTTPException(status_code=404, detail="Leaf not found")
    if not current_user.is_superuser and (leaf.created_by_id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")
    return leaf


@router.post("/", response_model=LeafPublic)
def create_leaf(
    *, session: SessionDep, current_user: CurrentUser, leaf_in: LeafCreate
) -> Any:
    """
    Create new leaf.
    """
    leaf = Leaf.model_validate(leaf_in, update={"created_by_id": current_user.id})
    session.add(leaf)
    session.commit()
    session.refresh(leaf)
    return leaf


@router.put("/{id}", response_model=LeafPublic)
def update_leaf(
    *,
    session: SessionDep,
    current_user: CurrentUser,
    id: uuid.UUID,
    leaf_in: LeafUpdate,
) -> Any:
    """
    Update a leaf.
    """
    leaf = session.get(Leaf, id)
    if not leaf:
        raise HTTPException(status_code=404, detail="Leaf not found")
    if not current_user.is_superuser and (leaf.created_by_id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")
    update_dict = leaf_in.model_dump(exclude_unset=True)
    leaf.sqlmodel_update(update_dict)
    session.add(leaf)
    session.commit()
    session.refresh(leaf)
    return leaf


@router.delete("/{id}")
def delete_leaf(
    session: SessionDep, current_user: CurrentUser, id: uuid.UUID
) -> Message:
    """
    Delete a leaf.
    """
    leaf = session.get(Leaf, id)
    if not leaf:
        raise HTTPException(status_code=404, detail="Leaf not found")
    if not current_user.is_superuser and (leaf.created_by_id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")
    session.delete(leaf)
    session.commit()
    return Message(message="Leaf deleted successfully")
