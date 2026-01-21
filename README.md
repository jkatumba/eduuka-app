# E-Duuka web app
![inventory](public/eduuka.png)

## Description
E-Duuka is an easy to use point of sale web application targeting small to medium scale shops in Uganda.

#### Inventory
It provides an inventory page to manage stock 
![inventory](public/inventory.png)

and sales page for making sales.

#### Sales
And sales page for making sales.
![sales](public/sales.png)

The app authenticates users for secure use. 

## Features

### 

### Roles
Three user roles are used :

**Staff** makes the sales

**Finance** verifies sales

**Admin** can promote staff to finance and vice versa
![inventory](public/admin.png)

### QR Scan
E-Duuka uses qr scanning to make trading seemless yet accurate
![qr scan](public/recordSale.png)



### Security
Data is encryted to prevent sniffing.

## Tech Stack

Nextjs

Typescript

Tailwind

MongoDB (Atlas)


### Installation
```bash
npm install mongoose next-auth bcryptjs framer-motion lucide-react clsx tailwind-merge react-qr-code @yudiel/react-qr-scanner --legacy-peer-deps

npm install -D @types/bcryptjs
```

### Run 
```bash
npm run dev
```

