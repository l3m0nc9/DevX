set -e

if [[ "${DEVX_TAG::1}" == "v" ]] ; then
    DEVX_TAG=${DEVX_TAG:1}
fi

echo "$DEVX_TAG"

set +e
docker compose version
run_code=$(echo $?)
set -e
if [[ -n "$DEVX_TAG" ]] ; then
    if [[ $run_code -eq 0 ]]; then
        docker compose build
        # docker compose push
    else
        docker-compose build
        # docker-compose push
    fi
else
    echo DEVX_TAG is not specified
    exit 1
fi

set +e
