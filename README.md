# Minimalist CV

Simple web app that renders minimalist CV with print-friendly layout.

Built with Next.js and shadcn/ui.

# Features

- Easily update by making chages to the [single config file](./src/data/resume-data.tsx)
- Built using Next.js 14, React, Typescript, Shadcn/ui, TailwindCss
- Auto generated Layout
- Responsive for different devices

# Layout

The home page is a hub: the name, an arc of words flowing past, and a way into each page. About, Projects, Open source, Experience, Skills, Posts and Contact each get their own focused page, and Resume shows the whole CV in the style of a Word resume, ready to save as a PDF. It opens in dark mode on a charcoal palette; light mode and a deep blue palette are a click away, and the choice is remembered in the browser.

Everything comes from [resume-data.tsx](./src/data/resume-data.tsx); the pages read it through [content.ts](./src/components/site/content.ts).

# Running locally
To run locally

- Run `npm install`
- Run `npm run dev`
- Site can be accessed at `localhost:3000`

# License

[MIT](https://choosealicense.com/licenses/mit/)
