FROM mcr.microsoft.com/devcontainers/javascript-node:1-22-bookworm
ARG PNPM_VERSION=10.6.3
RUN apt-get update && apt-get install -y --no-install-recommends \
    jq \
    zip \
    unzip \
    tree \
    ripgrep \
    dnsutils \
    netcat-openbsd \
    postgresql-client \
    redis-tools \
    docker.io \
    gh \
    gnupg \
    software-properties-common \
    && rm -rf /var/lib/apt/lists/*
RUN wget -O- https://apt.releases.hashicorp.com/gpg | gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg \
    && echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com bookworm main" | tee /etc/apt/sources.list.d/hashicorp.list \
    && apt-get update && apt-get install -y terraform \
    && rm -rf /var/lib/apt/lists/*
RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate
RUN npm install -g \
    vercel \
    turbo \
    @commitlint/cli \
    @commitlint/config-conventional
RUN curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "/tmp/awscliv2.zip" \
    && unzip /tmp/awscliv2.zip -d /tmp \
    && /tmp/aws/install \
    && rm -rf /tmp/aws /tmp/awscliv2.zip
USER node
WORKDIR /workspaces/ascendia-platform