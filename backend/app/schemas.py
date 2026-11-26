from pydantic import BaseModel, ConfigDict, Field, field_validator


class TareaNueva(BaseModel):
    titulo: str = Field(min_length=1, max_length=80)

    @field_validator("titulo")
    @classmethod
    def titulo_no_vacio(cls, valor: str) -> str:
        valor = valor.strip()
        if not valor:
            raise ValueError("Escribe un título válido")
        return valor


class Tarea(TareaNueva):
    model_config = ConfigDict(from_attributes=True)
    id: int
