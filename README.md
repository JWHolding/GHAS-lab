# GHAS-lab

Template Node.js app for testing Dependabot security updates.

This project intentionally pins `lodash` to a vulnerable/outdated version (`4.17.19`) so GitHub can raise an alert and Dependabot can propose an upgrade PR.

## Quick start

1. Install dependencies:

	```bash
	npm install
	```

2. Run the sample app:

	```bash
	npm start
	```

## Dependabot

Dependabot config is in `.github/dependabot.yml` and is set to monitor npm dependencies in the repository root.