deploy_dir := "/var/www/static/cheaper-pizza"

up:
    devenv up

deploy:
    bun run build
    ssh nixstinger 'test -d {{deploy_dir}} || sudo install -d -o "$(id -un)" {{deploy_dir}}'
    rsync -av build/ nixstinger:{{deploy_dir}}/
