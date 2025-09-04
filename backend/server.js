import express, { json } from "express";
import cors from "cors";
const app = express();
const PORT = 3001;

app.use(json());
app.use(cors());

const customers = [
  {
    ID: 1,
    Name: "John Doe",
    Email: "john.doe@example.com",
    Phone: "555-0101",
    Address: "123 Elm St",
  },
  {
    ID: 2,
    Name: "Jane Smith",
    Email: "jane.smith@example.com",
    Phone: "555-0102",
    Address: "456 Oak St",
  },
  {
    ID: 3,
    Name: "Alice Johnson",
    Email: "alice.johnson@example.com",
    Phone: "555-0103",
    Address: "789 Pine St",
  },
  {
    ID: 4,
    Name: "Bob Brown",
    Email: "bob.brown@example.com",
    Phone: "555-0104",
    Address: "101 Maple St",
  },
  {
    ID: 5,
    Name: "Charlie Davis",
    Email: "charlie.davis@example.com",
    Phone: "555-0105",
    Address: "202 Birch St",
  },
  {
    ID: 6,
    Name: "Diana Evans",
    Email: "diana.evans@example.com",
    Phone: "555-0106",
    Address: "303 Cedar St",
  },
  {
    ID: 7,
    Name: "Frank Green",
    Email: "frank.green@example.com",
    Phone: "555-0107",
    Address: "404 Spruce St",
  },
  {
    ID: 8,
    Name: "Grace Harris",
    Email: "grace.harris@example.com",
    Phone: "555-0108",
    Address: "505 Fir St",
  },
  {
    ID: 9,
    Name: "Hank Irving",
    Email: "hank.irving@example.com",
    Phone: "555-0109",
    Address: "606 Willow St",
  },
  {
    ID: 10,
    Name: "Ivy Jackson",
    Email: "ivy.jackson@example.com",
    Phone: "555-0110",
    Address: "707 Aspen St",
  },
];

app.get("/api/status", (req, res) => {
  const currentTime = new Date();
  res.json({ message: `Server is running at ${currentTime}` });
});

app.get("/api/customers", (req, res) => {
  res.status(200).json(customers);
});

app.get("/api/customers/:id", (req, res) => {
  const { id } = req.params;
  const parsedId = parseInt(id);

  const selectedCustomer = customers.find(
    (customer) => customer.ID === parsedId
  );

  res.status(200).json(selectedCustomer);
});

app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
