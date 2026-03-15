const https = require('https');

class LLMService {
  constructor() {
    this.anthropicKey = process.env.ANTHROPIC_API_KEY;
    this.openaiKey = process.env.OPENAI_API_KEY;
    this.provider = this.anthropicKey ? 'anthropic' : this.openaiKey ? 'openai' : null;
  }

  isAvailable() {
    return !!this.provider;
  }

  async chat(systemPrompt, messages, maxTokens = 1024) {
    if (this.provider === 'anthropic') {
      return this.anthropicChat(systemPrompt, messages, maxTokens);
    } else if (this.provider === 'openai') {
      return this.openaiChat(systemPrompt, messages, maxTokens);
    }
    throw new Error('No LLM provider configured');
  }

  async anthropicChat(systemPrompt, messages, maxTokens) {
    const body = JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-20250514',
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    return new Promise((resolve, reject) => {
      const req = https.request(
        {
          hostname: 'api.anthropic.com',
          path: '/v1/messages',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': this.anthropicKey,
            'anthropic-version': '2023-06-01',
            'Content-Length': Buffer.byteLength(body),
          },
        },
        (res) => {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => {
            try {
              const parsed = JSON.parse(data);
              if (res.statusCode >= 400) {
                reject(new Error(parsed.error?.message || `Anthropic API error: ${res.statusCode}`));
              } else {
                const text = parsed.content?.[0]?.text || '';
                resolve(text);
              }
            } catch (e) {
              reject(new Error('Failed to parse Anthropic response'));
            }
          });
        }
      );
      req.on('error', reject);
      req.setTimeout(30000, () => {
        req.destroy();
        reject(new Error('LLM request timeout'));
      });
      req.write(body);
      req.end();
    });
  }

  async openaiChat(systemPrompt, messages, maxTokens) {
    const body = JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      max_tokens: maxTokens,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    });

    return new Promise((resolve, reject) => {
      const req = https.request(
        {
          hostname: 'api.openai.com',
          path: '/v1/chat/completions',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.openaiKey}`,
            'Content-Length': Buffer.byteLength(body),
          },
        },
        (res) => {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => {
            try {
              const parsed = JSON.parse(data);
              if (res.statusCode >= 400) {
                reject(new Error(parsed.error?.message || `OpenAI API error: ${res.statusCode}`));
              } else {
                const text = parsed.choices?.[0]?.message?.content || '';
                resolve(text);
              }
            } catch (e) {
              reject(new Error('Failed to parse OpenAI response'));
            }
          });
        }
      );
      req.on('error', reject);
      req.setTimeout(30000, () => {
        req.destroy();
        reject(new Error('LLM request timeout'));
      });
      req.write(body);
      req.end();
    });
  }
}

module.exports = new LLMService();
