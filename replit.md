# Overview

Color Chain Reaction is a fast-paced 3D puzzle game built with React and Three.js. Players create chain reactions by clearing connected colored squares before a 6x6 grid fills up. The game features real-time 3D graphics, progressive difficulty scaling, and interactive gameplay mechanics including scoring, levels, and power-ups.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Core UI framework providing type safety and component-based architecture
- **Three.js with @react-three/fiber**: 3D graphics rendering engine integrated with React for immersive game visuals
- **@react-three/drei**: Additional Three.js utilities for enhanced 3D functionality
- **Zustand**: Lightweight state management for game state, audio controls, and chain reaction mechanics
- **Tailwind CSS + Radix UI**: Styling system with pre-built accessible UI components

## Game Logic Design
- **Grid System**: 6x6 matrix with null-safe square management and dynamic color generation
- **Chain Reaction Algorithm**: Flood-fill pattern matching for connected square detection using recursive traversal
- **Physics Simulation**: Gravity system for square falling mechanics and smooth animations
- **Progressive Difficulty**: Dynamic speed scaling based on score thresholds and level progression

## State Management
- **Game State Store**: Handles game phases (ready/playing/ended) with controlled state transitions
- **Chain Reaction Store**: Manages scoring, level progression, and clearing animations
- **Audio Store**: Controls sound effects and background music with mute functionality
- **Component-Level State**: Local state for UI interactions and 3D object animations

## 3D Graphics Pipeline
- **Canvas Setup**: Full-viewport WebGL canvas with optimized camera positioning and lighting
- **Component Architecture**: Modular 3D components for game squares, particle effects, and UI overlays
- **Animation System**: Frame-based animations using useFrame hooks for smooth 60fps gameplay
- **Performance Optimization**: Efficient rendering with proper cleanup and memory management

## Database Schema
- **Users Table**: Basic user authentication with username/password storage
- **PostgreSQL**: Relational database using Drizzle ORM for type-safe database operations
- **Session Management**: Express-based session handling for user persistence

## Build System
- **Vite**: Fast development server and build tool with hot module replacement
- **ESBuild**: Production bundling for optimal performance
- **TypeScript Compilation**: Strict type checking across client and server code
- **Asset Pipeline**: Support for 3D models, audio files, and shader resources

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database for user data storage
- **Drizzle ORM**: Type-safe database toolkit for schema management and queries

## 3D Graphics
- **Three.js**: Core 3D graphics library for WebGL rendering
- **@react-three/fiber**: React renderer for Three.js declarative 3D scenes
- **@react-three/drei**: Helper components and utilities for Three.js
- **@react-three/postprocessing**: Post-processing effects pipeline

## UI Framework
- **Radix UI**: Headless UI component library for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent UI iconography

## State & Utilities
- **Zustand**: Lightweight state management without boilerplate
- **React Query**: Server state management and caching (configured but minimal usage)
- **Class Variance Authority**: Type-safe CSS class composition utility

## Development Tools
- **TypeScript**: Static type checking and enhanced developer experience
- **Vite Plugin Ecosystem**: Runtime error overlay and GLSL shader support
- **PostCSS**: CSS processing pipeline with Tailwind integration