from sqlmodel import Session, SQLModel, create_engine

DATABASE_URL = "sqlite:///coretas.db"

engine = create_engine(
    DATABASE_URL,
    echo=False
)


def create_db():
    SQLModel.metadata.create_all(engine)


def get_session():
    return Session(engine)