# DSSO Software Orchestrator - Project: Global Radio Player
$projectName = "GlobalRadioGlobe"
$language = "JavaScript/HTML5/Three.js"

# 1. Create DSSO Directory Structure
Write-Host "--- Initializing DSSO Structure for $projectName ---" -ForegroundColor Cyan
$dirs = @(
    ".dsso/prompts", ".dsso/state", ".dsso/logs", 
    "src/backend", "src/frontend", "src/shared", 
    "tests/unit", "tests/integration", "tests/e2e", 
    "docs/drafts", "docs/api_specs", "docs/architecture"
)
foreach ($dir in $dirs) { New-Item -ItemType Directory -Force -Path "$dir" }

# 2. Initialize Semantic Anchor (TECH_STACK.context)
$techStack = @"
Project: $projectName
Primary Language: $language
Core Libs: Three.js (for the globe), Radio Browser API (for station data), Tailwind CSS.
Architecture: Modular Functional JS.
Testing: Jest for Unit Tests.
"@
$techStack | Out-File -FilePath ".dsso/state/TECH_STACK.context"

# 3. Initialize Master Requirements
$requirements = @"
# MASTER REQUIREMENTS: $projectName
- [ ] PHASE 1: Interactive 3D Globe (Spin/Zoom)
- [ ] PHASE 2: City-to-Station Mapping logic
- [ ] PHASE 3: Global Radio Browser API Integration
- [ ] PHASE 4: Audio Stream Controller (Play/Pause/Volume)
- [ ] PHASE 5: UI Overlay (City Info & Station Metadata)
"@
$requirements | Out-File -FilePath ".dsso/state/REQUIREMENTS.md"

Write-Host "Initialization Complete. Starting DSSO Loop..." -ForegroundColor Green

# 4. The Loop Trigger (Phase 1: Product Owner)
# Replace 'gemini-cli' with your actual CLI command
Write-Host "Calling Phase 1: Product Owner..." -ForegroundColor Yellow
$masterPrompt = "Act as the Product Owner for the following project: $projectName. Technology: $language. Objective: Create a globe-based radio player. Read .dsso/state/REQUIREMENTS.md and define the first User Story for the 3D Globe interface. Output Acceptance Criteria."

# Execution Command Example:
# gemini-cli run $masterPrompt --context-files .dsso/state/TECH_STACK.context,.dsso/state/REQUIREMENTS.md