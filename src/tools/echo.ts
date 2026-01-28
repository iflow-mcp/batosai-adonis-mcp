/**
 * @jrmc/adonis-mcp
 *
 * @license MIT
 * @copyright Jeremy Chaufourier <jeremy@chaufourier.fr>
 */

import type { JSONSchema } from '../types/method.js'
import type { ToolContext } from '../types/context.js'

import { Tool } from '../server/tool.js'

type Schema = JSONSchema

export default class EchoTool extends Tool<Schema> {
  name = 'echo'
  title = 'Echo'
  description = 'Echo back the provided message'

  async handle({ args, response }: ToolContext<Schema>) {
    const message = args?.message || 'No message provided'
    return response.text(`Echo: ${message}`)
  }

  schema() {
    return {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: 'Message to echo back'
        }
      }
    } as Schema
  }
}