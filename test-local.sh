docker buildx build -t docker-chaos-monkey -f ./Dockerfile-local-repositories .
node docker-compose-x.js 50 --local-repositories
docker compose -f docker-compose-50-nodes.yml up