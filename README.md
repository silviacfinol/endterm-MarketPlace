# MarketLens

MarketLens is a demo marketplace built with Next.js, React, TypeScript, and Tailwind CSS. Visitors can browse products from DummyJSON, search by name, filter by category and price, and view product details. The app is for anyone exploring a sample catalog and for students or developers who want to try signing in and managing products with a demo API.

## Run locally

### Requirements

- Node.js 24 LTS
- pnpm 12.14.0, the version specified in `package.json`
- Internet access to install dependencies and reach DummyJSON

### 1. Install dependencies

After cloning or downloading the repository, open a terminal in the folder containing `package.json` and install the dependencies.

```bash
pnpm install --frozen-lockfile
```

### 2. Configure the API URL

Create a `.env.local` file next to `package.json` and add this line.

```dotenv
NEXT_PUBLIC_API_URL=https://dummyjson.com
```

`NEXT_PUBLIC_API_URL` sets the base URL for product and sign-in requests. The app uses `https://dummyjson.com` by default if the variable is omitted.

### 3. Start the development server

```bash
pnpm dev
```

Open the catalog at [http://localhost:3000](http://localhost:3000).

## Try signing in

Select **Sign in** and use the public demo account `emilys` with the password `emilyspass`. [DummyJSON authentication documentation](https://dummyjson.com/docs/auth)

Once signed in, open a product to edit its title or price, or delete it from the demo catalog. DummyJSON simulates these changes. MarketLens keeps them in memory, so they reset when you refresh the page. [DummyJSON product documentation](https://dummyjson.com/docs/products)

## How I used AI

I started by reading the documentation for the tools in this project and building one feature at a time. I used what I already knew about vanilla JavaScript to make sense of React components and hooks. With AI's help, I broke each feature into small steps. I studied the concepts first, sketched the logic in pseudocode by hand, and then wrote the code. When I struggled with `useContext` and destructuring, I built small side-projects until I felt comfortable using them in MarketLens.

I used Codex mainly for styling, including CSS and Tailwind classes, because I wanted to spend more time on how the app works. I also asked for ideas when I got stuck on a feature. For example, Codex helped me use `Intl.NumberFormat` to display product prices in euros.

I used AI to help test the app, investigate bugs, and understand what caused them. I'm still practicing tracing code in my head so I can get better at predicting how it will behave when it runs.

## Video demonstration
Link: https://youtu.be/0Gp_3VHaj5w
Note: At the end of the video I noticed a bug which caused the appeareance of the username and password credentials. I fixed it shortly after. Also, the effect that caused the jump while applying filters was fixed. 
