# Software Studio Website

## Project Overview

A Turkish-language studio site that presents two software products, explains services and prepares project inquiries.

## Screenshots

![Software Studio Website running locally](preview.png)

## Features

- Browse product cards and service categories.
- Select a category and compose a project inquiry.
- Prepare an email draft or open a WhatsApp share link.

## Technologies Used

React 18 · Vite · Tailwind CSS · Framer Motion · Lucide

## Installation

Install Node.js 22 or newer and run `npm ci`. The sample contact configuration uses a reserved email domain.

## How to Run Locally

```sh
npm run dev -- --host 127.0.0.1
npm run build
```

Use the address printed by Vite. Stop the development server before building in the same terminal. The production bundle rendered in a local browser. No messages were sent. Web3Forms is optional and disabled by default. Only use public client configuration in this site.

## Project Structure

- `src/config/brand.js` supplies copy, navigation, contacts and product links.
- `src/components/` contains the page sections and inquiry form.
- `vite.config.js` fills in page metadata.

## Author

Çağatay Aka · [@Cagatayaka](https://github.com/Cagatayaka)
