install:
	npm --version
	npm install

run:
	npm run dev

docker_ship:
	bash routines/make_docker_ship.sh

clean:
	rm -rf .next
