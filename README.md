# Task Tracker API

Task Tracker API is a small Node.js API for managing tasks.

This project provides an API only. It does not include a browser-based frontend.

## Requirements

- Node.js 18 or later

## Setup

```bash
npm install
npm start
```

The server starts on port `8080`.

## Endpoints

### GET /tasks

Returns all tasks.

### POST /tasks

Creates a task.

Request body:

```json
{
  "title": "Write documentation"
}
```

### PATCH /tasks/:id/done

Marks a task as done.

## Task fields

A task has the following fields:

- id
- title
- done
