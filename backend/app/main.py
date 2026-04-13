from fastapi import FastAPI

app = FastAPI(title="Financial Risk Backend")


@app.get("/")
def read_root():
    return {"message": "Backend is running"}