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
