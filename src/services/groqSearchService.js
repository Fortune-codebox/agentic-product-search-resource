import groq from '../config/groq.js';

/**
 * Convert a natural-language query into structured filters.
 * Uses Groq tool calling to guarantee a JSON response.
 */
export async function extractFilters(userQuery) {
  const tools = [
    {
      type: 'function',
      function: {
        name: 'search_products',
        description: 'Search the product catalog using structured filters',
        parameters: {
          type: 'object',
          properties: {
            category: {
              type: 'string',
              description: 'Product category, e.g. "outdoor", "apparel", "camping"',
            },
            tags: {
              type: 'array',
              items: { type: 'string' },
              description: 'Keywords describing the product, e.g. ["waterproof", "hiking"]',
            },
            price_max: {
              type: 'number',
              description: 'Maximum price the user is willing to pay',
            },
          }
        },
      },
    },
  ];

  const messages = [
    {
      role: 'system',
      content:
        'You are a search assistant. Extract product search filters from the user query. ' +
        'Only use the provided tool. Do not make up filter values that the user did not imply.',
    },
    { role: 'user', content: userQuery },
  ];

  const response = await groq.chat.completions.create({
    model: 'openai/gpt-oss-20b', //'llama-3.3-70b-versatile'
    messages,
    tools,
    tool_choice: 'auto', // let Groq decide
    max_completion_tokens: 1024,
  });

  const message = response.choices[0].message;

  // Groq may return plain text if it didn't call the tool.
  if (!message.tool_calls || message.tool_calls.length === 0) {
    throw new Error('Groq did not return structured filters');
  }

  const toolCall = message.tool_calls[0];
  const filters = JSON.parse(toolCall.function.arguments);


  return filters;
}