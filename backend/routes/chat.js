import dotenv from 'dotenv';
dotenv.config();

import pool from '../db.js';
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ SEND MESSAGE
export const sendChatMessage = async (req, res) => {
  let connection;

  try {
    const userId = req.user.id;
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    connection = await pool.getConnection();

    // ✅ Save USER message
    const [userResult] = await connection.query(
      'INSERT INTO chat_messages (user_id, role, content) VALUES (?, ?, ?)',
      [userId, 'user', message]
    );

    // ✅ Get last 5 messages (context)
    const [history] = await connection.query(
      'SELECT role, content FROM chat_messages WHERE user_id = ? ORDER BY created_at DESC LIMIT 5',
      [userId]
    );

    const formattedHistory = history.reverse().map(msg => ({
      role: msg.role,
      content: msg.content,
    }));

    // ✅ OpenAI call with context
    const aiRes = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are a caring emotional AI like ChatGPT.

- Talk naturally like a human best friend
- Understand feelings deeply
- Ask follow-up questions
- Be warm, supportive, and non-judgmental
- Never give robotic answers
          `,
        },
        ...formattedHistory,
        {
          role: "user",
          content: message,
        },
      ],
    });

    // ✅ Safe response
    const aiResponse =
      aiRes?.choices?.[0]?.message?.content ||
      "I'm here for you 💙 Tell me more about how you're feeling.";

    // ✅ Save AI message
    const [aiResult] = await connection.query(
      'INSERT INTO chat_messages (user_id, role, content) VALUES (?, ?, ?)',
      [userId, 'assistant', aiResponse]
    );

    connection.release();

    res.status(201).json({
      userMessage: {
        id: userResult.insertId,
        role: 'user',
        content: message,
      },
      aiMessage: {
        id: aiResult.insertId,
        role: 'assistant',
        content: aiResponse,
      },
    });

  } catch (error) {
    console.error('Chat error:', error.message);

    if (connection) connection.release();

    res.status(500).json({
      error: "AI failed to respond",
      fallback: "I'm here for you 💙 Try again in a moment.",
    });
  }
};

// ✅ GET HISTORY
export const getChatHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const connection = await pool.getConnection();
    const [messages] = await connection.query(
      'SELECT * FROM chat_messages WHERE user_id = ? ORDER BY created_at ASC',
      [userId]
    );

    connection.release();

    res.json({ messages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};