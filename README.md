# Private Blockchain Network Setup Guide

This repository contains configurations for setting up private blockchain networks with low fees and simple deployment.

## 🚀 Quick Start Options

### Option 1: Ganache CLI (Fastest Setup)
- **Best for**: Development and testing
- **Setup time**: 30 seconds
- **Gas fees**: Virtually free
- **Complexity**: Minimal

### Option 2: Geth Private Network (Production-like)
- **Best for**: Production simulation, multi-node setup
- **Setup time**: 5 minutes
- **Gas fees**: Very low (configurable)
- **Complexity**: Moderate

### Option 3: Hardhat Network (Development Focus)
- **Best for**: Smart contract development
- **Setup time**: 2 minutes
- **Gas fees**: Free
- **Complexity**: Low

## 📁 Files Overview

- `genesis.json` - Genesis block configuration for Geth
- `setup-ganache.sh` - Quick Ganache setup script
- `setup-geth.sh` - Geth private network setup
- `setup-hardhat.js` - Hardhat network configuration
- `docker-compose.yml` - Docker setup for easy deployment

## 🔧 Requirements

- Node.js (v16+)
- Geth (optional for Option 2)
- Docker (optional for containerized setup)
