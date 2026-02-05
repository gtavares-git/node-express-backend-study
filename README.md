# node-express-backend-study

Code written during backend studies with **Node.js** and **Express**.

This repository is intentionally kept close to the structure used in a course to track learning progress and understanding of HTTP concepts and basic CRUD operations.

> This project does **not** represent my current architectural standards. It exists as a learning record.

---

## Purpose

* Practice HTTP verbs (GET, POST, PUT, DELETE)
* Understand route params and request body handling
* Learn how Express handles requests and responses
* Track learning evolution through Git commits

---

## What is implemented

A simple in-memory CRUD API for managing a list of heroes:

* `GET /` → Hello World
* `GET /oi` → Simple text response
* `GET /herois` → List all heroes
* `POST /herois` → Add a new hero
* `GET /herois/:id` → Get hero by id
* `PUT /herois/:id` → Update hero by id
* `DELETE /herois/:id` → Remove hero by id

Data is stored in a local array for learning purposes.

---

## How to run

```bash
npm install
node index.js
```

Server runs on:

```
http://localhost:3000
```

---

## Notes

* No database is used (intentionally)
* No layered architecture (kept as in the course)
* Focus is on understanding the basics before applying professional structure in other projects

---

## Learning Context

This repository is part of my backend learning journey. Future projects will follow a layered architecture with controllers, services, and repositories.
