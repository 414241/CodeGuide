1. Scope & Priority

    Which 2-3 features are MUST-HAVE for an MVP vs. nice-to-have? (I'm thinking: CodeTour-like walkthroughs + AI assistant + basic heatmaps as Phase 1) - Do we need to reinvent codetours? also, do we need a human to build the codetour tours or can you write a feature for llms to generate those tours? We need the tour to have full coverage or be accessible to be genrated dynamically for certain portions based on request context.
    Is this for a specific codebase you're onboarding people to right now, or a general tool? General tool.

2. "Git Blame Temporal Explainer"

   Do you mean: "Show me the evolution of this function over time" (commit history view with diffs)?
    Or: "Who last touched this and why" (enriched blame with PR descriptions, commit messages)?
    Or both: A timeline view where you can scrub through commits and see code state at each point? - Both
    -

    . The "Why Was This Changed?" Time Machine
    Concept: Code tells you what; Git tells you why. Mechanism:

    User selects a confusing block of code.
    Agent analyzes the git blame and retrieves the associated Pull Request description and discussion.
    Agent summarizes: "This caching logic was added 3 months ago because the 'Dashboard' page was taking >2s to load. See PR #405." Why it works: It gives the "Chesterton's Fence" context—why the code exists in its current form.

3. AI Provider & Documentation Generation

    Which AI provider? (OpenAI, Anthropic, local Ollama, etc.) - Any, preferabley latest and best like GPT Codex, Claude Opus/Sonnet, Kimi 2.5
    For flow diagrams: Mermaid.js integration is standard—should generated docs include Mermaid diagrams of function call chains? - Definitely yes
    Should docs be generated as Markdown files in the repo, or ephemeral (stored in extension state)? - markdown. let's keep it open for people to use as they need and elsewhere too

4. Heatmap Data Source

    Static analysis (file sizes, complexity metrics)? - Yes
    Test coverage data (needs coverage report integration)? - Yes, if available
    Runtime tracing (requires instrumenting code execution)? - Best, but only if available. Advertise to use this instrumentation in future projects.
    Git activity (which files change most frequently)? - Can be usefull too.

5. Decision Trees

    Static (predefined paths for common questions like "Where is auth handled?")? - AI generated but existing already for plausible contexts
    Dynamic (AI-generated based on current file/context)? -  Address requests based on user's need
    Both? - yes

- Also can the ai assistant be existing github copilot but modified with our prompt contexts? I mean use the same ai that user has access to already instead of buying credits again. if not, independent is fine.
- build all features we are dicussing. You can relax a bit on the documentation geenrator with scaffoldings. but, everything else needs to be thorough like production ready.
