export const featureRequests = [
  {
    id: "fr-1",
    title: "Multi-repo support for automations",
    description: "Automations currently work per-repo. Customers with large org structures (1,500+ repos) need cross-repo automation workflows.",
    priority: "high",
    mentions: 3,
    companies: ["Rokt", "Included Health", "Internal + Graphite"],
    meetingIds: [
      "2bc7c2e2-c376-42af-bbfa-12c298551115",
      "0a145c2d-7c49-4aff-9ac1-4beef294ac8c",
      "2db6b93b-a150-47e9-91e1-f7cb574625ba"
    ],
    category: "Automations",
  },
  {
    id: "fr-2",
    title: "BitBucket integration",
    description: "Lack of BitBucket support is blocking automations and web agents for Cribl. Not expected to ship next month, likely later this year.",
    priority: "high",
    mentions: 1,
    companies: ["Cribl"],
    meetingIds: ["a668dd5f-0e07-4fbc-b215-34ed1740c0db"],
    category: "Integrations",
  },
  {
    id: "fr-3",
    title: "Cross-repo context for BugBot",
    description: "BugBot currently reviews PRs within a single repo. Customers want cross-repo awareness for code review. Marked as 'coming soon' and high priority.",
    priority: "high",
    mentions: 1,
    companies: ["Rokt"],
    meetingIds: ["2bc7c2e2-c376-42af-bbfa-12c298551115"],
    category: "Code Review",
  },
  {
    id: "fr-4",
    title: "Private cloud environments",
    description: "Ability to run cloud agents on customer's own infrastructure for accessing internal tools and services behind firewalls.",
    priority: "high",
    mentions: 2,
    companies: ["Included Health", "Trilogy / DevFactory"],
    meetingIds: [
      "0a145c2d-7c49-4aff-9ac1-4beef294ac8c",
      "3e34c7bf-d02b-41c1-888b-cfb8eecbb750"
    ],
    category: "Cloud Agents",
  },
  {
    id: "fr-5",
    title: "Orchestrated SDLC pipeline",
    description: "End-to-end pipeline from planning → architecture → testing → validation → deployment. Cursor works as a 'lake not river' today — missing directional flow.",
    priority: "medium",
    mentions: 1,
    companies: ["Rokt"],
    meetingIds: ["2bc7c2e2-c376-42af-bbfa-12c298551115"],
    category: "Workflow",
  },
  {
    id: "fr-6",
    title: "Figma MCP integration approval pathway",
    description: "Multiple customers blocked by security review for Figma MCP. Described as a 'game changer' once approved. Need streamlined security approval process.",
    priority: "medium",
    mentions: 2,
    companies: ["LPL Financial", "Axiata Digital Labs"],
    meetingIds: [
      "68966aac-1f42-4f2b-9f14-437da7c7470c",
      "995d211f-74ff-429d-8278-34d14bc87221"
    ],
    category: "Integrations",
  },
  {
    id: "fr-7",
    title: "Skills evaluation framework",
    description: "Framework to evaluate and benchmark skill effectiveness, similar to Anthropic's recent release. Needed for measuring ROI of custom skills.",
    priority: "medium",
    mentions: 1,
    companies: ["Included Health"],
    meetingIds: ["0a145c2d-7c49-4aff-9ac1-4beef294ac8c"],
    category: "Platform",
  },
  {
    id: "fr-8",
    title: "Dynamic repository discovery for automations",
    description: "Automations should dynamically discover and target relevant repos instead of requiring manual per-repo configuration.",
    priority: "medium",
    mentions: 1,
    companies: ["Included Health"],
    meetingIds: ["0a145c2d-7c49-4aff-9ac1-4beef294ac8c"],
    category: "Automations",
  },
  {
    id: "fr-9",
    title: "Agent teams / swarm functionality",
    description: "Coordinated multi-agent workflows where agents can collaborate, hand off tasks, and work in parallel on complex features.",
    priority: "medium",
    mentions: 1,
    companies: ["Included Health"],
    meetingIds: ["0a145c2d-7c49-4aff-9ac1-4beef294ac8c"],
    category: "Cloud Agents",
  },
  {
    id: "fr-10",
    title: "Premium auto model selection",
    description: "Automatic model selection that picks the optimal model for each task. Currently in development, expected end of March.",
    priority: "medium",
    mentions: 2,
    companies: ["Cribl", "Trilogy / DevFactory"],
    meetingIds: [
      "a668dd5f-0e07-4fbc-b215-34ed1740c0db",
      "3e34c7bf-d02b-41c1-888b-cfb8eecbb750"
    ],
    category: "Platform",
  },
  {
    id: "fr-11",
    title: "Team-specific plugin/skills management",
    description: "Granular control over which plugins, skills, and MCP servers are available to specific teams within an organization.",
    priority: "medium",
    mentions: 1,
    companies: ["Included Health"],
    meetingIds: ["0a145c2d-7c49-4aff-9ac1-4beef294ac8c"],
    category: "Platform",
  },
  {
    id: "fr-12",
    title: "Sub-agent model inheritance in cloud",
    description: "Unclear whether sub-agents in cloud inherit the parent model or can specify different models. Needs clarification and support.",
    priority: "low",
    mentions: 1,
    companies: ["Trilogy / DevFactory"],
    meetingIds: ["3e34c7bf-d02b-41c1-888b-cfb8eecbb750"],
    category: "Cloud Agents",
  },
  {
    id: "fr-13",
    title: "MCP server allow-listing for trials",
    description: "Streamlined process for allow-listing MCP servers during trial periods. Currently requires separate security approval.",
    priority: "low",
    mentions: 2,
    companies: ["CI Global", "LPL Financial"],
    meetingIds: [
      "94585feb-0faa-4530-a285-46112a9a99a1",
      "68966aac-1f42-4f2b-9f14-437da7c7470c"
    ],
    category: "Integrations",
  },
  {
    id: "fr-14",
    title: "Atomic permissions for agent actions",
    description: "Fine-grained permission system preventing agents from executing destructive operations (e.g., Terraform deletions, database drops).",
    priority: "medium",
    mentions: 1,
    companies: ["Rokt"],
    meetingIds: ["2bc7c2e2-c376-42af-bbfa-12c298551115"],
    category: "Platform",
  },
  {
    id: "fr-15",
    title: "Stack PR support in Cloud Agents",
    description: "Cloud agents currently create single PRs. Customers want support for stacked/chained PRs for incremental review.",
    priority: "low",
    mentions: 1,
    companies: ["Internal + Graphite"],
    meetingIds: ["2db6b93b-a150-47e9-91e1-f7cb574625ba"],
    category: "Cloud Agents",
  },
  {
    id: "fr-16",
    title: "IntelliJ debug mode integration",
    description: "IntelliJ plugin supports agent, plan, and ask modes but is missing debug mode integration. Feature parity requested.",
    priority: "low",
    mentions: 2,
    companies: ["TNG Digital", "Axiata Digital Labs"],
    meetingIds: [
      "a939aadf-7f5f-43ed-9d08-dcc71460c36e",
      "995d211f-74ff-429d-8278-34d14bc87221"
    ],
    category: "Integrations",
  },
];

export const featureCategories = [...new Set(featureRequests.map(fr => fr.category))];

export const priorityCounts = featureRequests.reduce((acc, fr) => {
  acc[fr.priority] = (acc[fr.priority] || 0) + 1;
  return acc;
}, {});
