import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_PROMPT, MAX_TOKENS, MODEL } from '@/lib/system-prompt';

// Simple in-memory rate limiting
const rateMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetTime) {
    rateMap.set(ip, { count: 1, resetTime: now + 60000 });
    return true;
  }
  if (entry.count >= 60) return false;
  entry.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again in a minute.' },
        { status: 429 }
      );
    }

    const { messages } = await request.json();
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages are required.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured.' }, { status: 500 });
    }

    // Convert message format to Gemini's expected format
    const geminiMessages = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: geminiMessages,
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: MAX_TOKENS,
        }
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Gemini API error:', errorData);
      return NextResponse.json(
        { error: 'AI service temporarily unavailable. Please try again.' },
        { status: 502 }
      );
    }

    const data = await response.json();
    const assistantMessage = data.candidates?.[0]?.content?.parts?.[0]?.text || 'I apologize, I could not generate a response. Please try again.';

    // Extract followups if present
    let followups: string[] = [];
    const followupMatch = assistantMessage.match(/\{"followups":\s*\[[\s\S]*?\]\}/);
    if (followupMatch) {
      try {
        const parsed = JSON.parse(followupMatch[0]);
        followups = parsed.followups || [];
      } catch {
        // Ignore parse errors
      }
    }

    // Clean the message of the followup JSON
    const cleanMessage = assistantMessage.replace(/\{"followups":\s*\[[\s\S]*?\]\}/, '').trim();

    // Detect confidence tag
    let confidence = 'General Principle';
    if (cleanMessage.includes('[Confirmed by ECI]')) confidence = 'Confirmed by ECI';
    else if (cleanMessage.includes('[Varies by State]')) confidence = 'Varies by State';

    return NextResponse.json({
      message: cleanMessage.replace(/\[(Confirmed by ECI|General Principle|Varies by State)\]/g, '').trim(),
      confidence,
      followups: followups.length > 0 ? followups : [
        'How do I register to vote?',
        'What is an EVM?',
        'Explain the Model Code of Conduct'
      ],
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
