# API Reference

This document describes the Task Tracker API.

## Base URL

```text
http://localhost:8080
```

## Frontend

This project does not provide a frontend page.

## GET /tasks

Returns all tasks.

Query parameters are not supported.

## POST /tasks

Creates a new task.

Request body:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| title | string | yes | Task title |

Response status: `200 OK`

## PATCH /tasks/:id/done

Marks a task as completed.

Response:

```json
{
  "id": 1,
  "title": "Write lesson plan",
  "done": true
}
```
