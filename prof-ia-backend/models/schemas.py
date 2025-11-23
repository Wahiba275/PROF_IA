from pydantic import BaseModel

class UserRequest(BaseModel):
    message: str
    code: str | None = None
