FROM python:3.10-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Work from root because code expects BASE="/"
WORKDIR /

RUN apt-get update && apt-get install -y \
    build-essential \
    curl \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt /
RUN pip install --no-cache-dir -r /requirements.txt

# Copy EVERYTHING to root
COPY . /

EXPOSE 5000

CMD ["python", "app.py"]
