# syntax=docker/dockerfile:1.7
# Construir desde la raíz del repositorio: docker build -f deploy/Dockerfile .
# Las exclusiones están en deploy/Dockerfile.dockerignore (BuildKit lo usa con este Dockerfile).

FROM python:3.13-slim AS build
COPY --from=ghcr.io/astral-sh/uv:0.13.12 /uv /usr/local/bin/uv
ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    UV_PYTHON_DOWNLOADS=never \
    UV_PROJECT_ENVIRONMENT=/app/.venv
WORKDIR /app
COPY pyproject.toml uv.lock README.md ./
RUN uv sync --frozen --no-dev --no-install-project
COPY src ./src
RUN uv sync --frozen --no-dev --no-editable

FROM python:3.13-slim AS runtime
RUN groupadd --system --gid 10001 app \
    && useradd --system --uid 10001 --gid app --no-create-home --shell /usr/sbin/nologin app
WORKDIR /app
COPY --from=build --chown=app:app /app/.venv /app/.venv
ENV PATH="/app/.venv/bin:$PATH" \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    APP_ENV=production
USER 10001
EXPOSE 8000
CMD ["uvicorn", "--factory", "apuntasa_api.main:create_app", "--host", "0.0.0.0", "--port", "8000", "--proxy-headers"]
