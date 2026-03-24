import type { ComponentType } from 'react'

export type ToolId = 'json' | 'base64' | 'regex' | 'color' | 'jwt'

export interface ToolDefinition {
  id: ToolId
  title: string
  subtitle: string
  description: string
  component: ComponentType
}
