import { Course } from '../types/course';

const OLLAMA_API_URL = 'http://localhost:11434/api/chat';
const MODEL = 'meta-llama/llama-4-maverick';

export interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  message: string;
  error?: string;
}

export class AIAssistant {
  private static instance: AIAssistant;
  private context: string = '';

  private constructor() {}

  public static getInstance(): AIAssistant {
    if (!AIAssistant.instance) {
      AIAssistant.instance = new AIAssistant();
    }
    return AIAssistant.instance;
  }

  public async chat(messages: AIMessage[]): Promise<AIResponse> {
    try {
      const response = await fetch(OLLAMA_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            {
              role: 'system',
              content: `You are an AI assistant for BodhBox LMS. ${this.context}`,
            },
            ...messages,
          ],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from AI assistant');
      }

      const data = await response.json();
      return {
        message: data.message.content,
      };
    } catch (error) {
      return {
        message: '',
        error: error instanceof Error ? error.message : 'An error occurred',
      };
    }
  }

  public setCourseContext(course: Course) {
    this.context = `You are helping a student with the course "${course.title}". Course description: ${course.description}`;
  }

  public clearContext() {
    this.context = '';
  }
} 