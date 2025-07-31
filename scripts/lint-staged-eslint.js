#!/usr/bin/env node

const { execSync } = require('child_process');
const files = process.argv.slice(2);

try {
	execSync(`eslint --max-warnings 0 ${files.join(' ')}`);
} catch (e) {
	console.log('⚠️  ESLint issues found. You can fix them using: npm run lint');
	process.exit(0);
}
