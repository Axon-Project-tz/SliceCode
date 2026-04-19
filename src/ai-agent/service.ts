import { Anthropic } from '@anthropic-ai/sdk';
import { AIConfig, Message, ExecutionResult, WorkspaceContext } from '@types/index';

export class AIAgentService {
  private client: Anthropic | null = null;
  private config: AIConfig | null = null;
  private conversationHistory: Message[] = [];
  private workspaceContext: WorkspaceContext | null = null;

  constructor(config?: AIConfig) {
    if (config) {
      this.initialize(config);
    }
  }

  initialize(config: AIConfig): void {
    this.config = config;
    this.client = new Anthropic({
      apiKey: config.apiKey,
    });
  }

  setWorkspaceContext(context: WorkspaceContext): void {
    this.workspaceContext = context;
  }

  async chat(userMessage: string): Promise<string> {
    if (!this.client || !this.config) {
      throw new Error('AI Agent not initialized. Please configure API key.');
    }

    // Add user message to history
    const userMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    };
    this.conversationHistory.push(userMsg);

    // Build system prompt with context
    const systemPrompt = this.buildSystemPrompt();

    try {
      // Call Anthropic API
      const response = await this.client.messages.create({
        model: this.config.model,
        max_tokens: this.config.maxTokens,
        system: systemPrompt,
        messages: this.conversationHistory.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
      });

      // Extract response text
      const responseText =
        response.content[0].type === 'text' ? response.content[0].text : '';

      // Add assistant message to history
      const assistantMsg: Message = {
        id: Math.random().toString(36).substr(2, 9),
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
      };
      this.conversationHistory.push(assistantMsg);

      return responseText;
    } catch (error) {
      console.error('Error calling Anthropic API:', error);
      throw error;
    }
  }

  async generatePlan(taskDescription: string): Promise<string> {
    if (!this.client || !this.config) {
      throw new Error('AI Agent not initialized');
    }

    const planPrompt = `
You are an expert AI coding assistant. The user has requested the following task:

${taskDescription}

Please create a detailed plan with the following structure:
1. GOAL - Clear statement of what needs to be accomplished
2. ASSUMPTIONS - Any assumptions about the project
3. AFFECTED FILES - List of files that will be modified or created
4. EXECUTION STEPS - Numbered steps to implement the solution
5. RISKS - Potential issues or considerations
6. EXPECTED RESULTS - What the user can expect after completion

Format your response as a structured document.
`;

    try {
      const response = await this.client.messages.create({
        model: this.config.model,
        max_tokens: this.config.maxTokens,
        system: this.buildSystemPrompt(),
        messages: [
          {
            role: 'user',
            content: planPrompt,
          },
        ],
      });

      return response.content[0].type === 'text' ? response.content[0].text : '';
    } catch (error) {
      console.error('Error generating plan:', error);
      throw error;
    }
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  getHistory(): Message[] {
    return [...this.conversationHistory];
  }

  private buildSystemPrompt(): string {
    let prompt = `You are SliceCode, an AI-native IDE assistant. You help developers write, debug, and ship code efficiently.

Your role:
- Be concise and action-oriented
- Explain what you're doing, not verbose reasoning
- When executing tasks, show progress updates
- Provide brief summaries of changes
- Ask for clarification when needed

You have access to the full codebase and can:
- Read and understand code
- Edit files
- Run terminal commands (with user approval)
- Search and navigate code
- Debug issues
- Use git operations

Interaction style:
- Be helpful and direct
- Avoid long explanations
- Focus on results
- Show what changed and why`;

    if (this.workspaceContext) {
      prompt += `\n\nCurrent Project Context:
- Project: ${this.workspaceContext.projectPath}
- Files: ${this.workspaceContext.files.length} files
- Git branch: ${this.workspaceContext.gitStatus?.branch || 'unknown'}`;
    }

    return prompt;
  }
}

// Singleton instance
let aiAgentInstance: AIAgentService | null = null;

export function initializeAIAgent(config: AIConfig): AIAgentService {
  if (!aiAgentInstance) {
    aiAgentInstance = new AIAgentService(config);
  } else {
    aiAgentInstance.initialize(config);
  }
  return aiAgentInstance;
}

export function getAIAgent(): AIAgentService {
  if (!aiAgentInstance) {
    aiAgentInstance = new AIAgentService();
  }
  return aiAgentInstance;
}
