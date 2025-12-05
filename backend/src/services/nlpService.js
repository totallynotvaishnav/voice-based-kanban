import OpenAI from 'openai';
import * as chrono from 'chrono-node';

export const parseTaskFromText = async (transcript) => {
    try {
        const openai = new OpenAI({
            apiKey: process.env.OPENROUTER_API_KEY,
            baseURL: 'https://openrouter.ai/api/v1',
        });

        const prompt = `Extract task information from this text: "${transcript}"

Return a JSON object with these fields:
- title: The main task (string, required)
- description: Additional details if any (string, optional)
- priority: One of "Low", "Medium", "High", or "Urgent" (detect from keywords like urgent, critical, high priority)
- status: Default to "To Do" unless specified

Example input: "Create a high priority task to review the pull request for the authentication module by tomorrow evening"
Example output: {"title": "Review the pull request for the authentication module", "description": "", "priority": "High", "status": "To Do"}

Only return valid JSON, no markdown or explanation.`;

        const completion = await openai.chat.completions.create({
            model: 'mistralai/mistral-7b-instruct:free',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.3,
        });

        const content = completion.choices[0].message.content;
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        
        if (!jsonMatch) {
            throw new Error('No JSON found in response');
        }

        const parsedData = JSON.parse(jsonMatch[0]);

        // Parse date separately using chrono-node
        const parsedDates = chrono.parse(transcript);
        const dueDate = parsedDates.length > 0 ? parsedDates[0].start.date() : null;

        return {
            title: parsedData.title || '',
            description: parsedData.description || '',
            priority: parsedData.priority || 'Medium',
            status: parsedData.status || 'To Do',
            dueDate: dueDate,
        };
    } catch (error) {
        console.error('NLP parsing error:', error);
        throw new Error('Failed to parse task from text');
    }
};
