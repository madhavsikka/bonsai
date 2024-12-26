from pydantic import BaseModel
from typing import List
from typing_extensions import TypedDict

class Block(TypedDict):
    block_id: str
    content: str

class BlockList(BaseModel):
    blocks: List[Block]

