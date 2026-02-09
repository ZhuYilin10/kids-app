# Kids Agent App - Project Context

This is a mobile app for children built with Expo.

## Core Features
1. **Persona Selection**: Switch between 4 distinct AI agents.
2. **Voice Interaction**: STT (Speech-to-Text) for input, TTS (Text-to-Speech) for output.
3. **Vision**: Camera access to take pictures of objects and have the AI identify them.
4. **Kid-Friendly UI**: Large buttons, vibrant colors, clear typography, and sound effects.

## Agents (Personas)
- **Joy (General)**: A cheerful friend who helps with anything.
- **Bard (Storyteller)**: Tells magical stories and fables.
- **Dr. Know (Science)**: Explains the world in simple, fun terms.
- **Seeker (Visual)**: Helps identify things using the camera.

## Tech Stack
- **Framework**: Expo (React Native)
- **UI**: Custom styled components with a focus on accessibility and playfulness.
- **AI**: Domestic Models ONLY (MiniMax M2.1, Volcengine Doubao). NO external models (Gemini/Claude).
- **Voice**: `expo-speech` (System-level TTS), Domestic cloud STT/TTS (Planned).
- **Camera**: `expo-camera`.

## Development Plan
1. [ ] Set up project structure and navigation.
2. [ ] Implement the Persona selection screen.
3. [ ] Build the Chat interface with voice integration.
4. [ ] Integrate Camera functionality for the Seeker agent.
5. [ ] Polish the UI/UX for a premium kids' experience.
