type ServiceItem = {
  title: string;
  description: string;
  icon: string;
  tone: string;
  wide?: boolean;
  tags?: string[];
};

export const services: ServiceItem[] = [
  {
    title: "n8n Workflow Automation",
    description:
      "Connect your revenue, operations, and delivery stack with resilient n8n systems that route data, recover from failures, and scale without manual firefighting.",
    icon: "hub",
    tone: "text-primary",
    wide: true,
    tags: ["Reliable Flows", "Enterprise-Ready"]
  },
  {
    title: "Make.com Pipelines",
    description:
      "Deploy modular Make.com scenarios for rapid integration, process orchestration, and clean cross-platform handoffs.",
    icon: "timeline",
    tone: "text-secondary"
  },
  {
    title: "AI Creative Operations",
    description:
      "Scale campaign production with AI-assisted ideation, variant testing, and performance feedback loops that improve every sprint.",
    icon: "campaign",
    tone: "text-tertiary"
  }
];

type WhyChooseCard = {
  title: string;
  description: string;
  icon: string;
  color: "primary" | "secondary";
};

export const whyChooseCards: WhyChooseCard[] = [
  {
    title: "Hyper-Efficient Automation",
    description:
      "We design automation architectures that reduce repetitive work, remove bottlenecks, and increase output quality.",
    icon: "auto_fix_high",
    color: "primary"
  },
  {
    title: "Cutting-Edge AI Stack",
    description:
      "Your solutions are built on proven AI tooling, selected for reliability, cost control, and measurable business outcomes.",
    icon: "psychology",
    color: "secondary"
  },
  {
    title: "Zero-Latency Scalability",
    description:
      "Every workflow is engineered for growth, so you can increase throughput without rebuilding your operations stack.",
    icon: "speed",
    color: "primary"
  },
  {
    title: "Data-First Privacy",
    description:
      "We treat your data and process logic as core assets, with secure implementation patterns and clean access boundaries.",
    icon: "encrypted",
    color: "secondary"
  }
];

type RoadmapItem = {
  step: string;
  title: string;
  description: string;
  active?: boolean;
};

export const roadmap: RoadmapItem[] = [
  {
    step: "01",
    title: "AI Audit & Strategy",
    description:
      "We start by understanding your workflows, identifying inefficiencies, and crafting a unique AI transformation plan."
  },
  {
    step: "02",
    title: "Implementation & Training",
    description:
      "Our experts build and integrate your AI agents and n8n workflows, training your team for a smooth handoff."
  },
  {
    step: "03",
    title: "Handoff & Long-Term Support",
    description:
      "We deliver your fully functional AI systems with documentation, and provide ongoing optimization and support.",
    active: true
  }
];

type ToolStackItem = {
  title: string;
  description: string;
  icon: string;
  color: "primary" | "secondary" | "tertiary";
};

export const toolsStack: ToolStackItem[] = [
  {
    title: "n8n",
    description:
      "Workflow automation backbone for lead routing, CRM synchronization, and internal process orchestration.",
    icon: "account_tree",
    color: "primary"
  },
  {
    title: "Make.com",
    description:
      "Flexible visual automation for API bridging, operational handoffs, and cross-platform business systems.",
    icon: "settings_input_component",
    color: "secondary"
  },
  {
    title: "HeyGen / Synthesia",
    description:
      "AI avatar video workflows for onboarding, outreach, and scalable customer communication.",
    icon: "video_chat",
    color: "tertiary"
  },
  {
    title: "Runway / Kling AI",
    description:
      "Generative video tooling for rapid content iteration across paid and organic channels.",
    icon: "movie_edit",
    color: "primary"
  },
  {
    title: "ElevenLabs",
    description:
      "Studio-grade AI voice infrastructure for narration, localization, and conversational experiences.",
    icon: "record_voice_over",
    color: "secondary"
  },
  {
    title: "Canva / Firefly",
    description:
      "Creative production stack for ad concepts, brand assets, and fast campaign-ready design delivery.",
    icon: "brush",
    color: "tertiary"
  }
];
