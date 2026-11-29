.PHONY: dev build clean serve

dev:
	./dev.sh

build:
	./build.sh

clean:
	rm -rf public resources/_gen

serve: dev
