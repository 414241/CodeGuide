# CodeGuide - AI-Powered Codebase Onboarding

CodeGuide is a VS Code extension that revolutionizes how developers onboard to new codebases. It combines AI-generated interactive tours, temporal code exploration, heatmap visualization, and intelligent assistance to help developers understand complex codebases quickly.

## Features

### 🤖 AI-Generated Tours
- **Dynamic Tour Generation**: Ask the AI to create a tour for any aspect of your codebase (e.g., "Show me the authentication flow")
- **LLM-Powered**: Uses your preferred AI provider (GitHub Copilot, OpenAI, Anthropic Claude)
- **Step-by-Step Navigation**: Guided walkthrough with automatic file opening and line highlighting
- **Persistent Storage**: Tours are saved to `.vscode/tours/` for team sharing

### ⏰ Temporal Code Explorer
- **Git Blame Integration**: See who last touched code and when
- **PR Context Enrichment**: Pull request descriptions and discussions explain *why* changes were made
- **Evolution Timeline**: Track how specific code blocks have changed over time
- **"Chesterton's Fence" Context**: Understand why code exists in its current form before modifying it

### 🔥 Heatmap Visualization
- **Multi-Source Aggregation**: Combines Git activity, complexity metrics, test coverage, and runtime data
- **Visual File Explorer Overlay**: Color-coded files show hotspots and cold spots
- **Configurable Sources**: Choose which metrics to prioritize
- **Tooltip Details**: Hover for detailed metrics breakdown

### 🌳 Decision Tree Navigator
- **Static Guides**: Pre-built decision trees for common scenarios (finding auth, database code, API endpoints)
- **Dynamic Generation**: AI creates custom decision trees based on your queries
- **Interactive Navigation**: Click through options to find relevant code
- **Direct File Links**: Jump directly to suggested files from the tree

### 💬 AI Assistant Panel
- **Context-Aware Chat**: AI knows your current file and selection
- **Multiple Providers**: Works with Copilot, OpenAI, or Anthropic
- **Quick Actions**: Generate tours, explain code, find patterns with one click
- **Conversation History**: Maintains context across questions

### 📝 Documentation Generator
- **Auto-Generated Docs**: Creates Markdown documentation with Mermaid diagrams
- **Complexity Analysis**: Includes cyclomatic and cognitive complexity metrics
- **Dependency Mapping**: Shows what each module depends on
- **Architecture Diagrams**: Visual flowcharts of code structure

## Installation

### From VSIX (Manual)
```bash
# Build the extension
npm install
npm run package

# Install in VS Code
code --install-extension codeguide-1.0.0.vsix
```

### From VS Code Marketplace
Search for "CodeGuide" in the Extensions panel and click Install.

## Configuration

### AI Provider Setup

#### Option 1: GitHub Copilot (Recommended)
1. Install GitHub Copilot extension
2. Sign in to GitHub
3. CodeGuide will automatically use Copilot

#### Option 2: OpenAI
```json
{
  "codeguide.ai.provider": "openai",
  "codeguide.ai.openai.apiKey": "your-api-key",
  "codeguide.ai.openai.model": "gpt-4o"
}
```

#### Option 3: Anthropic Claude
```json
{
  "codeguide.ai.provider": "anthropic",
  "codeguide.ai.anthropic.apiKey": "your-api-key",
  "codeguide.ai.anthropic.model": "claude-3-5-sonnet-20241022"
}
```

### GitHub Integration (for PR context)
```json
{
  "codeguide.github.token": "your-github-pat"
}
```

### Heatmap Configuration
```json
{
  "codeguide.heatmap.enabled": true,
  "codeguide.heatmap.source": "combined"
}
```

Sources: `git`, `complexity`, `coverage`, `runtime`, `combined`

## Usage

### Generate a Tour
1. Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
2. Run "CodeGuide: Generate AI Tour"
3. Enter what you want to explore (e.g., "authentication flow")
4. The AI will analyze your codebase and create a step-by-step tour

### Explore Code History
1. Select code in the editor
2. Right-click and choose "CodeGuide: Explain Code History (Temporal)"
3. View the timeline of changes, PR context, and evolution

### Toggle Heatmap
1. Click the flame icon in the CodeGuide sidebar
2. Files will be color-coded based on activity/complexity
3. Hover for detailed metrics

### Use Decision Trees
1. Run "CodeGuide: Open Decision Tree"
2. Choose a preset or ask the AI to generate one
3. Navigate through options to find relevant code

### Chat with AI Assistant
1. Open the CodeGuide sidebar (compass icon)
2. Click on "AI Assistant"
3. Ask questions about your codebase

### Generate Documentation
1. Open a file you want to document
2. Run "CodeGuide: Generate Documentation"
3. View the generated Markdown with Mermaid diagrams

## Keyboard Shortcuts

| Command | Shortcut |
|---------|----------|
| Generate Tour | - |
| Explain History | - |
| Toggle Heatmap | - |
| Open Assistant | - |

*(Add custom keybindings in VS Code preferences)*

## Runtime Instrumentation (Optional)

For runtime heatmap data, instrument your code to generate `codeguide-runtime.json`:

```javascript
// Example middleware for Express
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    // Log to codeguide-runtime.json
  });
  next();
});
```

## Architecture

```
codeguide-vscode/
├── src/
│   ├── extension.ts          # Main entry point
│   ├── services/
│   │   ├── aiProvider.ts     # AI provider abstraction
│   │   ├── tourService.ts    # Tour management
│   │   ├── temporalService.ts # Git history analysis
│   │   ├── heatmapService.ts # Heatmap generation
│   │   ├── decisionTreeService.ts # Decision trees
│   │   └── docService.ts     # Documentation generation
│   ├── views/
│   │   ├── tourTreeProvider.ts    # Tour tree view
│   │   └── assistantWebview.ts    # AI assistant panel
│   ├── utils/
│   │   ├── git.ts            # Git operations
│   │   └── complexity.ts     # Code complexity analysis
│   └── types/
│       └── index.ts          # TypeScript types
├── package.json              # Extension manifest
└── README.md                 # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

- Issues: [GitHub Issues](https://github.com/yourorg/codeguide/issues)
- Discussions: [GitHub Discussions](https://github.com/yourorg/codeguide/discussions)

---

**Happy Coding! 🚀**
