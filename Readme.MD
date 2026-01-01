# Portal (React + Vite) — DevSecOps Security Testbed

## Overview
This repository contains a minimal frontend application built with React and Vite.
It is intentionally vulnerable and used for validating DevSecOps security scanning
and advisory mechanisms.

⚠️ Not intended for production use.

## Intentional Vulnerabilities
- Cross-Site Scripting (XSS) via dangerouslySetInnerHTML
- Hardcoded configuration values
- Missing input sanitization
- Vulnerable dependency (lodash)
- Debug build exposure
- Default nginx container configuration

## Run Locally
```bash
npm install
npm run dev
