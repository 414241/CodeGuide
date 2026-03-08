# CodeGuide - Quick Start Guide

## Overview

CodeGuide is a production-ready VS Code extension for AI-powered codebase onboarding. It combines:

1. **AI-Generated Tours** - Dynamic walkthroughs created by LLMs
2. **Temporal Code Explorer** - Git history with PR context
3. **Heatmap Visualization** - Multi-source activity/complexity overlay
4. **Decision Tree Navigator** - Interactive code discovery
5. **AI Assistant Panel** - Context-aware chat
6. **Documentation Generator** - Auto-generated docs with Mermaid diagrams

## Installation

### Option 1: Development Mode (Recommended for Testing)

```bash
# 1. Navigate to extension directory
cd /mnt/okcomputer/output/codeguide-vscode

# 2. Open in VS Code
code .

# 3. Press F5 to launch Extension Development Host
# This opens a new VS Code window with the extension loaded
```

### Option 2: Install from Source

```bash
# 1. Copy the extension to your VS Code extensions folder
cp -r /mnt/okcomputer/output/codeguide-vscode ~/.vscode/extensions/codeguide-1.0.0

# 2. Reload VS Code
# Press Cmd/Ctrl+Shift+P → "Developer: Reload Window"
```

### Option 3: Package as VSIX (For Distribution)

```bash
# 1. Install vsce (VS Code Extension Manager)
npm install -g @vscode/vsce

# 2. Package the extension
cd /mnt/okcomputer/output/codeguide-vscode
vsce package

# 3. Install the VSIX
code --install-extension codeguide-1.0.0.vsix
```

## Configuration

### 1. AI Provider Setup

Open VS Code settings (Cmd/Ctrl+,) and search for "CodeGuide":

**Option A: GitHub Copilot (Recommended - Free if you have Copilot)**
```json
{
  "codeguide.ai.provider": "copilot"
}
```

**Option B: OpenAI**
```json
{
  "codeguide.ai.provider": "openai",
  "codeguide.ai.openai.apiKey": "sk-...",
  "codeguide.ai.openai.model": "gpt-4o"
}
```

**Option C: Anthropic Claude**
```json
{
  "codeguide.ai.provider": "anthropic",
  "codeguide.ai.anthropic.apiKey": "sk-ant-...",
  "codeguide.ai.anthropic.model": "claude-3-5-sonnet-20241022"
}
```

### 2. GitHub Integration (Optional - for PR context)

```json
{
  "codeguide.github.token": "ghp_..."
}
```

Create token at: https://github.com/settings/tokens (needs `repo` scope)

### 3. Heatmap Settings

```json
{
  "codeguide.heatmap.enabled": true,
  "codeguide.heatmap.source": "combined"
}
```

Sources: `git`, `complexity`, `coverage`, `runtime`, `combined`

## Usage

### Feature 1: AI-Generated Tours

**Generate a Tour:**
1. Open Command Palette (`Cmd/Ctrl+Shift+P`)
2. Type: "CodeGuide: Generate AI Tour"
3. Enter your query: e.g., "Show me the authentication flow"
4. The AI analyzes your codebase and creates a step-by-step tour

**Start a Tour:**
1. Open the CodeGuide sidebar (compass icon in activity bar)
2. Click on "AI Tours" view
3. Click on any tour to start

**Tour Features:**
- Automatic file opening
- Line highlighting
- Step descriptions
- Navigation (Next/Previous/Stop)

### Feature 2: Temporal Code Explorer

**Analyze Code History:**
1. Select code in the editor
2. Right-click → "CodeGuide: Explain Code History (Temporal)"
3. View:
   - Git commits affecting the selection
   - PR descriptions and discussions
   - Code evolution timeline
   - Diff previews

**Why This Matters:**
Understand *why* code exists before changing it (Chesterton's Fence principle)

### Feature 3: Heatmap Visualization

**Toggle Heatmap:**
1. Click the flame icon in CodeGuide sidebar
2. Or run: "CodeGuide: Toggle Heatmap View"

**What You See:**
- 🟢 Green dots: Low activity/complexity
- 🟡 Yellow dots: Medium activity/complexity  
- 🔥 Red flames: High activity/complexity

**Data Sources:**
- Git commit frequency
- Code complexity (cyclomatic, cognitive)
- Test coverage (if available)
- Runtime activity (if instrumented)

### Feature 4: Decision Tree Navigator

**Open Navigator:**
1. Run: "CodeGuide: Open Decision Tree"
2. Choose a preset or ask AI to generate one

**Presets Available:**
- Find Authentication Code
- Find Database Code
- Find API Code
- Custom (AI-generated)

**Navigation:**
- Answer questions to narrow down
- Click options to navigate
- Jump directly to suggested files

### Feature 5: AI Assistant Panel

**Open Assistant:**
1. Click CodeGuide icon in activity bar
2. Select "AI Assistant" view

**Example Queries:**
- "Explain this file"
- "Find where auth is handled"
- "Show me the data flow"
- "What are the main components?"
- "Generate a tour of this codebase"

**Features:**
- Context-aware (knows current file/selection)
- Conversation history
- Quick action buttons
- Code explanations

### Feature 6: Documentation Generator

**Generate Docs:**
1. Open a file
2. Run: "CodeGuide: Generate Documentation"
3. View generated Markdown with:
   - Function descriptions
   - Complexity analysis
   - Dependency lists
   - Mermaid architecture diagrams

**Output Location:**
`docs/codeguide/<filename>.md`

## Keyboard Shortcuts

Add custom keybindings in `keybindings.json`:

```json
[
  {
    "key": "ctrl+shift+t",
    "command": "codeguide.generateTour"
  },
  {
    "key": "ctrl+shift+h",
    "command": "codeguide.showHeatmap"
  },
  {
    "key": "ctrl+shift+a",
    "command": "codeguide.openAssistant"
  }
]
```

## Runtime Instrumentation (Optional)

For runtime heatmap data, instrument your application:

### Node.js/Express Example

```javascript
// middleware/codeguide.js
const fs = require('fs');
const path = require('path');

const runtimeData = new Map();

function codeguideMiddleware(req, res, next) {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const route = req.route?.path || req.path;
    
    runtimeData.set(route, {
      duration,
      timestamp: new Date().toISOString(),
      method: req.method
    });
    
    // Save periodically
    const outputPath = path.join(process.cwd(), '.vscode', 'codeguide-runtime.json');
    fs.writeFileSync(outputPath, JSON.stringify(Object.fromEntries(runtimeData), null, 2));
  });
  
  next();
}

module.exports = codeguideMiddleware;
```

## Architecture

```
codeguide-vscode/
├── src/
│   ├── extension.ts              # Entry point, commands
│   ├── services/
│   │   ├── aiProvider.ts         # OpenAI, Anthropic, Copilot providers
│   │   ├── tourService.ts        # Tour generation & playback
│   │   ├── temporalService.ts    # Git history & PR enrichment
│   │   ├── heatmapService.ts     # Multi-source heatmap
│   │   ├── decisionTreeService.ts # Static & dynamic trees
│   │   └── docService.ts         # Documentation generation
│   ├── views/
│   │   ├── tourTreeProvider.ts   # Tour tree view
│   │   └── assistantWebview.ts   # AI assistant panel
│   ├── utils/
│   │   ├── git.ts                # Git operations
│   │   └── complexity.ts         # Code complexity analysis
│   └── types/
│       └── index.ts              # TypeScript types
├── dist/                         # Compiled output
├── package.json                  # Extension manifest
└── README.md                     # Full documentation
```

## Troubleshooting

### Issue: "GitHub Copilot not authenticated"
**Solution:** Install GitHub Copilot extension and sign in

### Issue: "OpenAI API key not configured"
**Solution:** Add API key to VS Code settings

### Issue: Heatmap not showing
**Solution:** 
1. Toggle heatmap on
2. Check that workspace has Git history
3. Verify `codeguide.heatmap.enabled` is true

### Issue: PR context not showing
**Solution:** 
1. Add GitHub token to settings
2. Ensure commit messages contain PR numbers (#123)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Test in Extension Development Host (F5)
5. Submit pull request

## License

MIT License

---

**Built with ❤️ for developers who value understanding code**
