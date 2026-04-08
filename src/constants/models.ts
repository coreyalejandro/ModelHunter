export interface AIModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  strengths: string[];
  niche: string;
  freeTier: string;
  contextWindow: string;
  latency: 'Ultra-Low' | 'Low' | 'Medium' | 'High';
  isNiche: boolean;
  directLink: string;
}

export const MODELS: AIModel[] = [
  {
    id: 'deepseek-v3',
    name: 'DeepSeek-V3',
    provider: 'DeepSeek',
    description: 'A massive MoE model that rivals GPT-4o in coding and math at a fraction of the cost.',
    strengths: ['Coding', 'Mathematics', 'Logic'],
    niche: 'High-end reasoning for developers',
    freeTier: 'Free daily tokens on DeepSeek platform',
    contextWindow: '128k',
    latency: 'Medium',
    isNiche: true,
    directLink: 'https://chat.deepseek.com/',
  },
  {
    id: 'llama-3.1-8b-groq',
    name: 'Llama 3.1 8B (Groq)',
    provider: 'Meta / Groq',
    description: 'The fastest inference in the world. Near-instant responses for lightweight tasks.',
    strengths: ['Speed', 'Real-time interaction', 'Efficiency'],
    niche: 'Real-time voice/chat agents',
    freeTier: 'Generous free tier on Groq Cloud',
    contextWindow: '8k - 128k',
    latency: 'Ultra-Low',
    isNiche: false,
    directLink: 'https://groq.com/',
  },
  {
    id: 'mistral-nemo',
    name: 'Mistral NeMo',
    provider: 'Mistral AI / NVIDIA',
    description: 'A 12B model designed to fit in a single consumer GPU (RTX 4090) while outperforming Llama 3 8B.',
    strengths: ['Local hosting', 'Efficiency', 'Multilingual'],
    niche: 'Privacy-focused local deployment',
    freeTier: 'Open weights (Free to host)',
    contextWindow: '128k',
    latency: 'Low',
    isNiche: true,
    directLink: 'https://huggingface.co/mistralai/Mistral-Nemo-Base-2407',
  },
  {
    id: 'phi-3.5-mini',
    name: 'Phi-3.5 Mini',
    provider: 'Microsoft',
    description: 'A tiny 3.8B parameter model that punches way above its weight class in reasoning.',
    strengths: ['Mobile deployment', 'Logic', 'Summarization'],
    niche: 'Edge computing and mobile apps',
    freeTier: 'Free on Azure AI Studio / Hugging Face',
    contextWindow: '128k',
    latency: 'Low',
    isNiche: true,
    directLink: 'https://huggingface.co/microsoft/Phi-3.5-mini-instruct',
  },
  {
    id: 'qwen-2.5-coder',
    name: 'Qwen 2.5 Coder',
    provider: 'Alibaba Cloud',
    description: 'Specialized coding model that often beats much larger models in Python and C++.',
    strengths: ['Code generation', 'Debugging', 'Technical reasoning'],
    niche: 'Niche software engineering tasks',
    freeTier: 'Free on Hugging Face Spaces',
    contextWindow: '128k',
    latency: 'Medium',
    isNiche: true,
    directLink: 'https://huggingface.co/spaces/Qwen/Qwen2.5-Coder-Artifacts',
  },
  {
    id: 'command-r-plus',
    name: 'Command R+',
    provider: 'Cohere',
    description: 'Optimized for RAG (Retrieval Augmented Generation) and long-context tool use.',
    strengths: ['RAG', 'Tool use', 'Business workflows'],
    niche: 'Enterprise search and retrieval',
    freeTier: 'Free for research on Cohere dashboard',
    contextWindow: '128k',
    latency: 'Medium',
    isNiche: true,
    directLink: 'https://cohere.com/command',
  },
  {
    id: 'hermes-3-llama-3.1',
    name: 'Hermes 3',
    provider: 'Nous Research',
    description: 'A fine-tuned version of Llama 3.1 with enhanced roleplay and creative capabilities.',
    strengths: ['Creative writing', 'Roleplay', 'Instruction following'],
    niche: 'Uncensored creative exploration',
    freeTier: 'Free on various open-source providers',
    contextWindow: '128k',
    latency: 'Medium',
    isNiche: true,
    directLink: 'https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B',
  }
];
