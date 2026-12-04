# Mismos comandos que el pipeline (.gitlab-ci.yml). `make check` = lo que debe pasar antes de un MR.
UV ?= uv

.PHONY: install run format lint test test-fast security openapi check

install:
	$(UV) sync --frozen --all-groups

run:
	$(UV) run uvicorn --factory apuntasa_api.main:create_app --reload --port 8000

format:
	$(UV) run ruff format .
	$(UV) run ruff check . --fix

lint:
	$(UV) run ruff check .
	$(UV) run ruff format --check .
	$(UV) run mypy
	$(UV) run lint-imports

test:
	$(UV) run pytest --cov --cov-report=term --cov-report=xml:coverage.xml --junitxml=report.xml

test-fast:
	$(UV) run pytest tests/unit tests/architecture tests/contract -q

security:
	$(UV) run bandit -c pyproject.toml -r src -ll
	$(UV) export --frozen --all-groups --no-emit-project --format requirements-txt -q -o .audit-requirements.txt
	$(UV) run pip-audit --strict --disable-pip --require-hashes -r .audit-requirements.txt; \
		status=$$?; rm -f .audit-requirements.txt; exit $$status

openapi:
	$(UV) run python scripts/export_openapi.py

check: lint test security
