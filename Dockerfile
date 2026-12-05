# Static portfolio served by unprivileged NGINX (runs as non-root on port 8080)
FROM nginxinc/nginx-unprivileged:1.27-alpine

LABEL org.opencontainers.image.title="nourgad-portfolio" \
      org.opencontainers.image.source="https://github.com/nourGAD/portfolio" \
      org.opencontainers.image.authors="Nour Gad"

COPY deploy/docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --chown=101:101 docs/index.html docs/devops.html docs/case-rbs.html docs/case-mop.html docs/devops_portfolio.html docs/Nour_Gad_CV.pdf docs/Nour_Gad_CV_Telecom.pdf docs/Nour_Gad_CV_Cloud_Software.pdf /usr/share/nginx/html/
COPY --chown=101:101 docs/img /usr/share/nginx/html/img

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
