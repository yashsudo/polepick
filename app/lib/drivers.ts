export interface Driver {
  id: number;
  name: string;
  team: string;
}

export const DRIVERS: Driver[] = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 3, name: "Charles Leclerc", team: "Ferrari" },
  { id: 4, name: "Lando Norris", team: "McLaren" },
  { id: 5, name: "Oscar Piastri", team: "McLaren" },
  { id: 6, name: "Carlos Sainz", team: "Williams" },
  { id: 7, name: "George Russell", team: "Mercedes" },
  { id: 8, name: "Andrea Kimi Antonelli", team: "Mercedes" },
  { id: 9, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 10, name: "Lance Stroll", team: "Aston Martin" },
];
