# ⚡ Brahmastra AI – Multi-Agent AI Platform

**Brahmastra AI** is a full-stack, AI-powered platform that brings multiple specialized AI agents together into a single intelligent workspace. Instead of relying on one general-purpose chatbot, Brahmastra uses a multi-agent architecture to handle different tasks through dedicated agents and structured workflows.

Built using the **MERN Stack, LangChain, LangGraph, Redis, Docker, and AWS**, the platform supports intelligent conversations, web research, coding assistance, task automation, document processing, presentation generation, and image generation.

---

## 🚀 Key Features

### 🤖 7 Specialized AI Agents

Brahmastra AI integrates seven specialized agents, each designed for a particular category of tasks.

| Agent | Description |
|---|---|
| 💬 Chat Agent | Handles general conversations and intelligent queries. |
| 🔍 Web Search Agent | Searches the web and gathers relevant information using Tavily. |
| 💻 Coding Agent | Assists with programming questions, code generation, and debugging. |
| ⚙️ Task Assistant Agent | Handles task-oriented requests and multi-step assistance. |
| 📄 PDF Agent | Processes PDF documents using Retrieval-Augmented Generation (RAG). |
| 📊 PPT Agent | Generates PowerPoint presentations based on user requirements. |
| 🎨 Image Agent | Handles AI-powered image generation and image-related tasks. |

### 🧠 Multi-Agent Architecture
- Built using LangChain and LangGraph.
- Uses specialized agents for different categories of user requests.
- Implements stateful workflows using LangGraph nodes and conditional edges.
- Routes requests to appropriate agents based on the input and available context.
- Supports multi-step execution rather than relying on a single LLM response.

### 📚 Retrieval-Augmented Generation (RAG)
- PDF document extraction and text processing.
- Document splitting into smaller chunks.
- Embedding-based semantic retrieval.
- Qdrant vector database for vector storage and retrieval.
- Context-aware responses based on uploaded documents.

### 🔎 Intelligent Web Search
- Integrated Tavily for web search.
- Retrieves relevant information from external sources.
- Supports research-oriented queries and information gathering.

### 🔐 Authentication & Session Management
- Secure user authentication.
- Redis-based session and conversation management.
- Maintains conversation context for AI interactions.

### 💳 Credit-Based Payment System
- Razorpay payment gateway integration.
- Credit-based access to AI features.
- Supports payment verification and credit management.

### ☁️ Cloud Storage & Deployment
- Amazon S3 for storing generated files, including presentations and images.
- Docker-based application containerization.
- AWS EC2 deployment.
- Separate frontend, backend, and AI-agent services.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs

### AI & Agentic AI
- LangChain
- LangGraph
- Large Language Models (LLMs)
- ChatGroq
- Tavily API
- Retrieval-Augmented Generation (RAG)
- Qdrant Vector Database

### Database & Storage
- MongoDB – Application data
- Redis – Session and conversation management
- Qdrant – Vector storage and semantic retrieval
- Amazon S3 – Generated file storage

### Payments & Infrastructure
- Razorpay
- Docker
- AWS EC2
- AWS S3
- Git & GitHub

---

## 🔄 How It Works

1. The user submits a request through the React frontend.
2. The Express backend receives and processes the request.
3. The request is forwarded to the AI service.
4. The router identifies the appropriate agent based on the request and available context.
5. LangGraph manages the execution workflow using nodes, edges, and conditional routing.
6. The selected agent performs the required task using the relevant LLMs and external services.
7. Redis manages conversation and session context.
8. Generated files can be stored in Amazon S3.
9. The final response is returned to the frontend.

---

## 🧩 Understanding the Agentic AI Architecture

One of the core concepts behind Brahmastra is **Agentic AI**.

Traditional chatbots generally respond to user queries using a single model interaction. Brahmastra takes a different approach by using multiple specialized agents.

Each agent is responsible for a particular task, while LangGraph manages how these agents execute and interact through structured workflows.

**Role of LangChain:**
- Integrates LLMs with tools and external services.
- Provides components for prompt management and retrieval workflows.
- Helps connect models with the application.

**Role of LangGraph:**
- Defines agent workflows.
- Manages state across multiple execution steps.
- Uses nodes and edges to control workflow execution.
- Supports conditional routing between different operations.

---

## ☁️ Deployment Architecture

The project uses cloud infrastructure to support application hosting, AI processing, and generated file storage.

| Service | Purpose |
|---|---|
| AWS EC2 | Application and backend hosting |
| Docker | Containerization |
| AWS S3 | Generated file storage |
| Redis | Session and conversation management |
| MongoDB | Application database |
| Qdrant | Vector database |

---

## 🎯 Project Objectives

The primary objective of Brahmastra AI is to explore how multiple specialized AI agents can work together to solve different categories of real-world problems.

The project demonstrates practical implementation of:

- Full-stack application development.
- Agentic AI and multi-agent orchestration.
- LLM integration and prompt engineering.
- LangChain and LangGraph workflows.
- Retrieval-Augmented Generation.
- Vector databases and semantic search.
- Redis-based session management.
- Payment gateway integration.
- Cloud deployment and storage.


