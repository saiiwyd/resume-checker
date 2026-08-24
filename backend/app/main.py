"""
BridgeTheGap — FastAPI application entrypoint.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse, Response

from app.api.routes.analyze import router as analyze_router
from app.api.routes.proctoring import router as proctoring_router

app = FastAPI(title="BridgeTheGap API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    # Allow file uploads from the Next.js dev server without browser CORS blocking.
    # Since the frontend doesn't send cookies/credentials, we can safely disable it.
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)
app.include_router(proctoring_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/", include_in_schema=False)
def root() -> RedirectResponse:
    # Visiting the API base URL in a browser should take you to Swagger.
    return RedirectResponse(url="/docs", status_code=307)


@app.get("/favicon.ico", include_in_schema=False)
def favicon() -> Response:
    # Browsers request a favicon automatically; we don't ship one yet.
    # Returning 204 prevents noisy 404 logs during local development.
    return Response(status_code=204)
