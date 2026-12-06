from fastapi import FastAPI

app = FastAPI(title="Example API")


@app.get("/ping")
def ping() -> dict[str, bool]:
    return {"ok": True}
