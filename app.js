echo "const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Welcome to Web App Jira Demo!');
});

app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));" > app.js

# Create .gitignore for Node.js
echo "node_modules/

