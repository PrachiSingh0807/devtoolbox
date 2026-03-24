import type { ToolDefinition } from '../../types/tool'
import { Base64Tool } from './Base64Tool'
import { ColorConverterTool } from './ColorConverterTool'
import { JsonFormatterTool } from './JsonFormatterTool'
import { JwtDecoderTool } from './JwtDecoderTool'
import { RegexTesterTool } from './RegexTesterTool'

export const toolDefinitions: Record<ToolDefinition['id'], ToolDefinition> = {
  json: {
    id: 'json',
    title: 'JSON Formatter + Validator',
    subtitle: 'Indent, lint, and verify JSON payloads',
    description: 'Format deeply nested JSON, validate syntax instantly, and copy clean output for API workflows.',
    component: JsonFormatterTool,
  },
  base64: {
    id: 'base64',
    title: 'Base64 Encoder/Decoder',
    subtitle: 'Unicode-safe string transform',
    description: 'Convert plain text and Base64 safely in the browser with instant error handling.',
    component: Base64Tool,
  },
  regex: {
    id: 'regex',
    title: 'Regex Tester',
    subtitle: 'Live match highlighting and quick diagnostics',
    description: 'Test regular expressions against sample text and inspect matches with live visual highlighting.',
    component: RegexTesterTool,
  },
  color: {
    id: 'color',
    title: 'Color Converter',
    subtitle: 'HEX, RGB, and HSL in sync',
    description: 'Shift across HEX, RGB, and HSL while previewing color output and copying values quickly.',
    component: ColorConverterTool,
  },
  jwt: {
    id: 'jwt',
    title: 'JWT Decoder',
    subtitle: 'Inspect token payloads locally',
    description: 'Decode JWT headers and payloads without network calls to keep sensitive tokens local.',
    component: JwtDecoderTool,
  },
}
