const https = require('https');

class ClaudeAgent {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.model = 'claude-sonnet-4-20250514';
        this.maxTokens = 4096;
    }

    async chat(messages, systemPrompt) {
        // messages = [{role: 'user', content: '...'}, {role: 'assistant', content: '...'}]
        const payload = {
            model: this.model,
            max_tokens: this.maxTokens,
            system: systemPrompt,
            messages: messages,
        };

        return new Promise((resolve, reject) => {
            const data = JSON.stringify(payload);
            const req = https.request({
                hostname: 'api.anthropic.com',
                path: '/v1/messages',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': this.apiKey,
                    'anthropic-version': '2023-06-01',
                    'Content-Length': Buffer.byteLength(data),
                },
            }, (res) => {
                let body = '';
                res.on('data', chunk => body += chunk);
                res.on('end', () => {
                    if (res.statusCode !== 200) {
                        reject(new Error(`Claude API error (${res.statusCode}): ${body}`));
                        return;
                    }
                    try {
                        const parsed = JSON.parse(body);
                        const text = parsed.content?.find(b => b.type === 'text')?.text || '';
                        resolve(text);
                    } catch (e) {
                        reject(new Error('Failed to parse Claude API response'));
                    }
                });
            });
            req.on('error', reject);
            req.setTimeout(60000, () => { req.destroy(); reject(new Error('Claude API request timeout')); });
            req.write(data);
            req.end();
        });
    }
}

module.exports = ClaudeAgent;
